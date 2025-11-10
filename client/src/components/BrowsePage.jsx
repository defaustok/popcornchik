import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { listPublicVideos, getVideo } from '../services/videosService';
import './BrowsePage.css';

const BrowsePage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const selectedId = searchParams.get('ppc');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listPublicVideos();
      setVideos(Array.isArray(data) ? data : (data?.videos || []));
    } catch (e) {
      setError('Failed to load public videos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let active = true;
    const fetchSelected = async () => {
      if (!selectedId) {
        setSelectedVideo(null);
        return;
      }
      try {
        const resp = await getVideo(selectedId);
        const v = resp?.video ?? resp; // service may return wrapped response
        if (active) setSelectedVideo(v);
      } catch (e) {
        if (active) setSelectedVideo(null);
      }
    };
    fetchSelected();
    return () => { active = false; };
  }, [selectedId]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.delete('ppc');
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchParams]);

  return (
    <div className="browse-page">
      <div className="header">
        <h1>Browse</h1>
        <button onClick={load} disabled={loading}>{loading ? 'Loading...' : 'Refresh'}</button>
      </div>

      {error && <div className="error">{error}</div>}

      {videos.length === 0 && !loading ? (
        <p className="muted">No public videos yet.</p>
      ) : (
        <div className="grid">
          {videos.map((v) => (
            <div key={v.id} className="card" onClick={() => setSearchParams({ ppc: String(v.id) })}>
              <div className="card-header">
                <h3 className="title">{v.title}</h3>
                <span className="badge">Public</span>
              </div>
              {v.description && <p className="description">{v.description}</p>}
              <div className="meta">
                <span>{(v.torrentLinks || v.torrents || []).length} magnet(s)</span>
                <span className="owner">by #{v.ownerId}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedVideo && (
        <div className="modal-overlay" onClick={() => setSearchParams({})}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSearchParams({})}>×</button>
            <div className="modal-header">
              <h2>{selectedVideo.title}</h2>
              <span className="badge">Public</span>
            </div>
            {selectedVideo.description && (
              <p className="modal-description">{selectedVideo.description}</p>
            )}
            <div className="modal-meta">
              <span>Owner #{selectedVideo.ownerId}</span>
              <span>{(selectedVideo.torrentLinks || selectedVideo.torrents || []).length} magnet(s)</span>
            </div>
            <div className="modal-section">
              <h4>Magnet Links</h4>
              {((selectedVideo.torrentLinks || selectedVideo.torrents || []).length === 0) ? (
                <p className="muted">No magnets attached.</p>
              ) : (
                <ul className="magnets">
                  {(selectedVideo.torrentLinks || selectedVideo.torrents || []).map((l) => {
                    const getHash = () => {
                      if (l.infoHash) return l.infoHash;
                      const m = (l.magnetUri || '').match(/xt=urn:btih:([^&]+)/);
                      return m ? m[1] : null;
                    };
                    const hash = getHash();
                    return (
                      <li key={l.id}>
                        <span className="label">{l.label || hash || 'Magnet'}</span>
                        {hash && (
                          <button
                            className="open-torrent"
                            onClick={() => navigate(`/torrent/${encodeURIComponent(hash)}`)}
                            title="Open torrent"
                          >
                            Open
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrowsePage;