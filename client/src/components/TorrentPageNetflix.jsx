import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Download, Star, Calendar, Clock, Users, Award, Info, Share, Plus, ThumbsUp, Volume2, ExternalLink } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import { config } from '../config/environment';
import { api } from '../utils/apiClient';
import progressService from '../services/progressService';
import './TorrentPageNetflix.css';

const TorrentPageNetflix = () => {
  const { torrentHash } = useParams();
  const navigate = useNavigate();
  const [torrent, setTorrent] = useState(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [recentProgress, setRecentProgress] = useState({});
  const [imdbData, setImdbData] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedHero, setCopiedHero] = useState(false);

  // Build a tokenized stream URL for external players
  const buildStreamUrlWithToken = (fileIndex) => {
    const base = config.getStreamUrl(torrentHash, fileIndex);
    const token = localStorage.getItem('popcornchik_token');
    return token ? `${base}?token=${encodeURIComponent(token)}` : base;
  };

  // Try to open a custom URL scheme (vlc://, iina://) via a temporary anchor
  const openWithProtocol = (url) => {
    try {
      // Prefer direct navigation to avoid opening about:blank in a new tab
      window.location.href = url;
      // Fallback via hidden iframe for Safari/WebKit edge cases
      setTimeout(() => {
        try {
          const iframe = document.createElement('iframe');
          iframe.style.display = 'none';
          iframe.src = url;
          document.body.appendChild(iframe);
          setTimeout(() => document.body.removeChild(iframe), 1500);
        } catch {}
      }, 150);
    } catch (e) {
      console.warn('Failed to invoke protocol handler:', e);
    }
  };

  // Open the current stream in VLC or IINA
  const handleOpenExternalPlayer = (fileIndex, player = 'vlc') => {
    const streamUrl = buildStreamUrlWithToken(fileIndex);
    const token = localStorage.getItem('popcornchik_token');
    if (!token) {
      console.warn('JWT token not found; opening without token may fail.');
    }

    if (player === 'vlc') {
      // Prefer VLC x-callback with a hosted M3U; then fall back to direct stream
      const m3uUrl = `${config.apiBaseUrl}/api/torrents/${encodeURIComponent(torrentHash)}/files/${fileIndex}/playlist.m3u`;
      const variants = [
        `vlc-x-callback://x-callback-url/stream?url=${encodeURIComponent(m3uUrl)}`,
        `vlc-x-callback://x-callback-url/stream?url=${encodeURIComponent(streamUrl)}`,
        `vlc://open?url=${encodeURIComponent(m3uUrl)}`,
        `vlc://${encodeURI(streamUrl)}`
      ];
      openWithProtocol(variants[0]);
      setTimeout(() => openWithProtocol(variants[1]), 500);
      setTimeout(() => openWithProtocol(variants[2]), 1000);
      setTimeout(() => openWithProtocol(variants[3]), 1500);

    } else if (player === 'iina') {
      const variants = [
        `iina://open?url=${encodeURIComponent(streamUrl)}`,
        `iina://weblink?url=${encodeURIComponent(streamUrl)}`
      ];
      openWithProtocol(variants[0]);
      setTimeout(() => openWithProtocol(variants[1]), 600);
    }
  };

  // Provide a downloadable XSPF playlist for VLC as a reliable fallback
  const handleDownloadVlcPlaylist = (fileIndex) => {
    const streamUrl = buildStreamUrlWithToken(fileIndex);
    const title = files[fileIndex]?.name || `stream-${fileIndex}`;
    const xspf = `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<playlist version="1" xmlns="http://xspf.org/ns/0/">\n` +
      `  <trackList>\n` +
      `    <track>\n` +
      `      <location>${streamUrl}</location>\n` +
      `      <title>${title}</title>\n` +
      `    </track>\n` +
      `  </trackList>\n` +
      `</playlist>`;
    const blob = new Blob([xspf], { type: 'application/xspf+xml' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${(title || 'stream').replace(/\.[^.]+$/, '')}.xspf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  // Provide an M3U playlist (per macOS VLC behavior) as an alternative
  const handleDownloadM3uPlaylist = (fileIndex) => {
    const streamUrl = buildStreamUrlWithToken(fileIndex);
    const title = files[fileIndex]?.name || `stream-${fileIndex}`;
    const m3u = `#EXTM3U\n#EXTINF:-1,${title}\n${streamUrl}\n`;
    const blob = new Blob([m3u], { type: 'audio/x-mpegurl' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${(title || 'stream').replace(/\.[^.]+$/, '')}.m3u`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const fetchIMDBData = useCallback(async () => {
    try {
      const data = await api.get(`${config.apiBaseUrl}/api/torrents/${torrentHash}/imdb`);
      
      if (data.success && data.imdb) {
        setImdbData(data.imdb);
        console.log('📺 IMDB data loaded:', data.imdb.Title || data.imdb.title || 'No title found');
        console.log('📺 IMDB data object:', data.imdb);
      } else {
        console.log('❌ No IMDB data found');
        setImdbData(null);
      }
    } catch (err) {
      console.error('Error fetching IMDB data:', err);
      setImdbData(null);
    }
  }, [torrentHash]);

  const fetchTorrentDetails = useCallback(async () => {
    try {
      setLoading(true);
      
      const data = await api.get(`${config.apiBaseUrl}/api/torrents/${torrentHash}`);
      // Support both { torrent, files } and flat response shapes
      const torrentData = data?.torrent || data;
      setTorrent(torrentData || null);
      setFiles((data?.files) || (torrentData?.files) || []);
      
    } catch (err) {
      console.error('Error fetching torrent details:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [torrentHash]);

  const fetchTorrentProgress = useCallback(async () => {
    try {
      const data = await api.get(`${config.apiBaseUrl}/api/torrents/${torrentHash}`);
      const torrentData = data?.torrent || data;
      if (torrentData) {
        setTorrent(prev => ({ ...(prev || {}), ...torrentData }));
      }
    } catch (err) {
      console.error('Error fetching progress:', err);
    }
  }, [torrentHash]);

  useEffect(() => {
    if (torrentHash) {
      fetchTorrentDetails();
      fetchIMDBData();
      
      // Load progress only once on mount
      const allProgress = progressService.getAllProgress();
      console.log('📊 All progress data:', allProgress);
      
      const torrentProgress = {};
      Object.values(allProgress).forEach(progress => {
        if (progress.torrentHash === torrentHash) {
          torrentProgress[progress.fileIndex] = progress;
        }
      });
      console.log('📊 Filtered progress for torrent:', torrentHash, torrentProgress);
      
      // Also test direct progress retrieval for file 0
      const directProgress = progressService.getProgress(torrentHash, 0);
      console.log('📊 Direct progress for file 0:', directProgress);
      
      setRecentProgress(torrentProgress);
      
      // Only run progress fetching if no video is selected
      const progressInterval = setInterval(() => {
        if (!selectedVideo) {
          fetchTorrentProgress();
        }
      }, 2000);
      
      return () => clearInterval(progressInterval);
    }
  }, [torrentHash, fetchTorrentDetails, fetchIMDBData, fetchTorrentProgress, selectedVideo]);

  const formatFileSize = (bytes) => {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (!bytes || isNaN(bytes) || bytes === 0) return '0 B';
    const i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
    if (isNaN(i) || i < 0) return '0 B';
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatSpeed = (bytesPerSecond) => {
    if (bytesPerSecond === 0) return '0 B/s';
    const k = 1024;
    const sizes = ['B/s', 'KB/s', 'MB/s', 'GB/s'];
    const i = Math.floor(Math.log(bytesPerSecond) / Math.log(k));
    return parseFloat((bytesPerSecond / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const handleDownload = (fileIndex) => {
    const downloadUrl = config.getDownloadUrl(torrentHash, fileIndex);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = files[fileIndex]?.name || 'download';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyVlcLink = async (fileIndex, isHero = false) => {
    try {
      const streamUrl = buildStreamUrlWithToken(fileIndex);
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(streamUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = streamUrl;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      if (isHero) {
        setCopiedHero(true);
        setTimeout(() => setCopiedHero(false), 1500);
      } else {
        setCopiedIndex(fileIndex);
        setTimeout(() => setCopiedIndex(null), 1500);
      }
    } catch (err) {
      console.error('Failed to copy VLC link:', err);
    }
  };

  if (loading) {
    return (
      <div className="netflix-page">
        <div className="netflix-loading">
          <div className="netflix-spinner"></div>
          <p>Loading content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="netflix-page">
        <div className="netflix-error">
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button 
            className="netflix-retry-btn"
            onClick={() => {
              setError(null);
              setLoading(true);
              fetchTorrentDetails();
              fetchIMDBData();
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (selectedVideo) {
    const videoKey = `${torrentHash}-${selectedVideo.index}-${selectedVideo.name}`;
    
    // Try multiple methods to get progress
    const progressFromState = recentProgress[selectedVideo.index]?.currentTime || 0;
    const progressFromService = progressService.getProgress(torrentHash, selectedVideo.index);
    const directServiceTime = progressFromService?.currentTime || 0;
    
    // Use the direct service method as primary
    const initialProgress = directServiceTime || progressFromState;
    
    console.log('🎬 Video selected:', selectedVideo.name, 'Resume from:', initialProgress + 's');
    
    return (
      <div className="video-overlay">
        <VideoPlayer
          key={videoKey}
          src={buildStreamUrlWithToken(selectedVideo.index)}
          title={selectedVideo.name}
          onClose={() => setSelectedVideo(null)}
          onTimeUpdate={() => {
            // The VideoPlayer itself handles saving progress with correct duration
            // We don't need to save it here since VideoPlayer saves every 5 seconds
          }}
          initialTime={initialProgress}
          torrentHash={torrentHash}
          fileIndex={selectedVideo.index}
        />
      </div>
    );
  }

  const mainVideoFile = files.find(file => 
    /\.(mp4|avi|mkv|mov|wmv|flv|webm|m4v)$/i.test(file.name)
  );

  const videoFiles = files.filter(file => 
    /\.(mp4|avi|mkv|mov|wmv|flv|webm|m4v)$/i.test(file.name)
  );

  const otherFiles = files.filter(file => 
    !/\.(mp4|avi|mkv|mov|wmv|flv|webm|m4v)$/i.test(file.name)
  );

  return (
    <div className="netflix-page">
      {/* Hero Section */}
      <div className="netflix-hero" style={{
        backgroundImage: (() => {
          // Prefer backdrop for header, fallback to poster, then default gradient
          if (imdbData?.Backdrop) {
            return `linear-gradient(to right, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.3) 100%), url(${imdbData.Backdrop})`;
          } else if (imdbData?.Poster && imdbData.Poster !== 'N/A') {
            return `linear-gradient(to right, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0.2) 100%), url(${imdbData.Poster})`;
          } else {
            return 'linear-gradient(135deg, #0f0f23 0%, #1a1a3a 50%, #2d2d5f 100%)';
          }
        })()
      }}>
        <div className="netflix-hero-content">
          <button 
            className="netflix-back-btn"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <div className="netflix-title-section">
            <h1 className="netflix-title">
              {(() => {
                const fallbackFromFile = mainVideoFile ? mainVideoFile.name.replace(/\.[^.]+$/, '').replace(/[._]+/g, ' ') : null;
                return imdbData?.Title || torrent?.name || fallbackFromFile || 'Unknown Title';
              })()}
            </h1>
            
            {imdbData && (
              <div className="netflix-meta">
                <div className="netflix-rating">
                  <Star size={16} className="star-icon" />
                  <span>{imdbData.imdbRating}/10</span>
                  <span className="netflix-votes">({imdbData.imdbVotes} votes)</span>
                </div>
                
                <div className="netflix-info-row">
                  <span className="netflix-year">{imdbData.Year}</span>
                  <span className="netflix-rated">{imdbData.Rated}</span>
                  <span className="netflix-runtime">{imdbData.Runtime}</span>
                  <span className="netflix-genre">{imdbData.Genre}</span>
                </div>
              </div>
            )}

            <div className="netflix-action-buttons">
              {mainVideoFile && (
                <button 
                  className="netflix-play-btn"
                  onClick={() => setSelectedVideo(mainVideoFile)}
                >
                  <Play size={20} />
                  {recentProgress[mainVideoFile.index] ? 'Resume' : 'Play'}
                </button>
              )}
              
              {mainVideoFile && (
                <button 
                  className="netflix-secondary-btn"
                  onClick={() => handleDownload(mainVideoFile.index)}
                  title="Download video"
                >
                  <Download size={20} />
                  Download
                </button>
              )}

              {mainVideoFile && (
                <>
                <button 
                  className="netflix-secondary-btn"
                  onClick={() => handleOpenExternalPlayer(mainVideoFile.index, 'vlc')}
                  title="Open in VLC"
                >
                  <Play size={20} />
                  Open in VLC
                </button>
                <button 
                  className="netflix-secondary-btn"
                  onClick={() => handleDownloadVlcPlaylist(mainVideoFile.index)}
                  title="Download VLC playlist (fallback)"
                >
                  <Download size={20} />
                  VLC Playlist
                </button>
                <button 
                  className="netflix-secondary-btn"
                  onClick={() => handleDownloadM3uPlaylist(mainVideoFile.index)}
                  title="Download M3U playlist (fallback)"
                >
                  <Download size={20} />
                  M3U Playlist
                </button>
                  <button 
                    className="netflix-secondary-btn"
                    onClick={() => handleOpenExternalPlayer(mainVideoFile.index, 'iina')}
                    title="Open in IINA"
                  >
                    <Play size={20} />
                    Open in IINA
                  </button>
                  <button 
                    className="netflix-secondary-btn"
                    onClick={() => handleCopyVlcLink(mainVideoFile.index, true)}
                    title="Copy stream URL for VLC"
                  >
                    <ExternalLink size={20} />
                    {copiedHero ? 'Copied' : 'Copy VLC Link'}
                  </button>
                </>
              )}
              
              <button className="netflix-secondary-btn">
                <Plus size={20} />
                My List
              </button>
              
              <button className="netflix-secondary-btn">
                <ThumbsUp size={20} />
                Rate
              </button>
              
              <button className="netflix-secondary-btn">
                <Share size={20} />
                Share
              </button>
            </div>

            {imdbData?.Plot && (
              <p className="netflix-description">
                {imdbData.Plot}
              </p>
            )}
          </div>

          {imdbData?.Poster && imdbData.Poster !== 'N/A' && (
            <div className="netflix-poster">
              <img src={imdbData.Poster} alt={imdbData.Title} />
            </div>
          )}
        </div>
      </div>

      {/* Content Details */}
      <div className="netflix-content">
        <div className="netflix-main-content">
          {/* Episodes/Files Section */}
          <div className="netflix-section">
            <h2>Episodes & Files</h2>
            <div className="netflix-episodes">
              {videoFiles.map((file, index) => {
                const progress = recentProgress[file.index];
                const progressPercentage = progress ? (progress.currentTime / progress.duration) * 100 : 0;
                
                return (
                  <div key={file.index} className="netflix-episode">
                    <div className="netflix-episode-thumbnail">
                      <button 
                        className="netflix-episode-play"
                        onClick={() => setSelectedVideo(file)}
                      >
                        <Play size={16} />
                      </button>
                      {progress && (
                        <div className="netflix-progress-bar">
                          <div 
                            className="netflix-progress-fill"
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                      )}
                    </div>
                    
                    <div className="netflix-episode-info">
                      <div className="netflix-episode-header">
                        <h4>Episode {index + 1}</h4>
                        <span className="netflix-episode-duration">
                          {formatFileSize(file.length)}
                        </span>
                      </div>
                      <p className="netflix-episode-title">{file.name}</p>
                      {progress && progress.currentTime != null && progress.duration != null && (
                        <p className="netflix-episode-progress">
                          {progressService.formatTime(progress.currentTime)} / {progressService.formatTime(progress.duration)}
                        </p>
                      )}
                    </div>
                    
                    <div className="netflix-episode-actions">
                      <button 
                        className="netflix-episode-download"
                        onClick={() => handleDownload(file.index)}
                        title="Download episode"
                      >
                        <Download size={18} />
                      </button>
                      <button 
                        className="netflix-episode-download"
                        onClick={() => handleOpenExternalPlayer(file.index, 'vlc')}
                        title="Open in VLC"
                      >
                        <Play size={18} />
                      </button>
                      <button 
                        className="netflix-episode-download"
                        onClick={() => handleOpenExternalPlayer(file.index, 'iina')}
                        title="Open in IINA"
                      >
                        <Play size={18} />
                      </button>
                      <button 
                        className={`netflix-episode-copy ${copiedIndex === file.index ? 'copied' : ''}`}
                        onClick={() => handleCopyVlcLink(file.index)}
                        title="Copy stream URL for VLC"
                      >
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Additional Files */}
          {otherFiles.length > 0 && (
            <div className="netflix-section">
              <h2>Additional Files</h2>
              <div className="netflix-files">
                {otherFiles.map(file => (
                  <div key={file.index} className="netflix-file">
                    <div 
                      className="netflix-file-icon"
                      onClick={() => handleDownload(file.index)}
                      style={{ cursor: 'pointer' }}
                      title="Download file"
                    >
                      <Download size={16} />
                    </div>
                    <div className="netflix-file-info">
                      <span className="netflix-file-name">{file.name}</span>
                      <span className="netflix-file-size">{formatFileSize(file.length || file.size || 0)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="netflix-sidebar">
          {imdbData && (
            <>
              <div className="netflix-info-card">
                <h3>Cast</h3>
                <p>{imdbData.Actors}</p>
              </div>

              <div className="netflix-info-card">
                <h3>Director</h3>
                <p>{imdbData.Director}</p>
              </div>

              <div className="netflix-info-card">
                <h3>Writer</h3>
                <p>{imdbData.Writer}</p>
              </div>

              {imdbData.Awards && imdbData.Awards !== 'N/A' && (
                <div className="netflix-info-card">
                  <h3>Awards</h3>
                  <p>{imdbData.Awards}</p>
                </div>
              )}

              <div className="netflix-info-card">
                <h3>Ratings</h3>
                <div className="netflix-ratings">
                  <div className="netflix-rating-item">
                    <span>IMDB</span>
                    <span>{imdbData.imdbRating}/10</span>
                  </div>
                  {imdbData.rottenTomatosRating !== 'N/A' && (
                    <div className="netflix-rating-item">
                      <span>Rotten Tomatoes</span>
                      <span>{imdbData.rottenTomatosRating}</span>
                    </div>
                  )}
                  {imdbData.metacriticRating !== 'N/A' && (
                    <div className="netflix-rating-item">
                      <span>Metacritic</span>
                      <span>{imdbData.metacriticRating}/100</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Torrent Stats */}
          <div className="netflix-info-card">
            <h3>Download Info</h3>
            <div className="netflix-torrent-stats">
              <div className="netflix-stat">
                <span>Size</span>
                <span>{formatFileSize(torrent?.size || 0)}</span>
              </div>
              <div className="netflix-stat">
                <span>Progress</span>
                <span>{(() => {
                  const raw = torrent?.progress ?? 0;
                  const percent = raw > 1 ? Math.round(raw) : Math.round(raw * 100);
                  return `${percent}%`;
                })()}</span>
              </div>
              <div className="netflix-stat">
                <span>Speed</span>
                <span>{formatSpeed(torrent?.downloadSpeed || 0)}</span>
              </div>
              <div className="netflix-stat">
                <span>Peers</span>
                <span>{torrent?.peers || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TorrentPageNetflix;
