import React, { useEffect, useMemo, useState } from 'react';
import {
  listPublicVideos,
  listMyVideos,
  createVideo,
  getVideo,
  addMagnetToVideo,
  removeMagnetFromVideo,
  updateVideo,
  deleteVideo,
  uploadTorrentToVideo
} from '../services/videosService';
import { getTorrents } from '../services/api';
import './VideosPage.css';

const VideosPage = () => {
  const [scope, setScope] = useState('mine');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [torrents, setTorrents] = useState([]);

  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    isPublic: false,
    magnetLinks: ['']
  });

  const loadVideos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = scope === 'mine' ? await listMyVideos() : await listPublicVideos();
      setVideos(Array.isArray(data) ? data : (data?.videos || []));
    } catch (e) {
      setError('Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  const loadVideoDetails = async (id) => {
    if (!id) return;
    try {
      const v = await getVideo(id);
      setSelectedVideo(v);
    } catch (e) {
      console.error(e);
    }
  };

  const loadTorrents = async () => {
    try {
      const list = await getTorrents();
      const items = Array.isArray(list) ? list : (list?.torrents || []);
      setTorrents(items);
    } catch (e) {
      console.error('Failed to load torrents', e);
    }
  };

  useEffect(() => {
    loadVideos();
    loadTorrents();
  }, [scope]);

  useEffect(() => {
    if (selectedVideoId) loadVideoDetails(selectedVideoId);
  }, [selectedVideoId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        title: createForm.title.trim(),
        description: createForm.description.trim(),
        isPublic: createForm.isPublic,
        magnetLinks: createForm.magnetLinks.filter((m) => !!m && m.trim().length > 0)
      };
      const created = await createVideo(payload);
      setCreateForm({ title: '', description: '', isPublic: false, magnetLinks: [''] });
      setScope('mine');
      setSelectedVideoId(created?.id);
      await loadVideos();
    } catch (e) {
      setError('Failed to create video');
    }
  };

  const addMagnet = async (magnet, label = '') => {
    if (!selectedVideoId || !magnet) return;
    try {
      await addMagnetToVideo(selectedVideoId, magnet, label);
      await loadVideoDetails(selectedVideoId);
    } catch (e) {
      console.error(e);
      setError('Failed to add magnet');
    }
  };

  const removeMagnet = async (linkId) => {
    if (!selectedVideoId || !linkId) return;
    try {
      await removeMagnetFromVideo(selectedVideoId, linkId);
      await loadVideoDetails(selectedVideoId);
    } catch (e) {
      console.error(e);
      setError('Failed to remove magnet');
    }
  };

  const toggleVisibility = async () => {
    if (!selectedVideo) return;
    try {
      const updated = await updateVideo(selectedVideo.id, { isPublic: !selectedVideo.isPublic });
      setSelectedVideo((prev) => ({ ...prev, isPublic: updated?.isPublic ?? !prev.isPublic }));
      await loadVideos();
    } catch (e) {
      setError('Failed to update visibility');
    }
  };

  const handleDeleteVideo = async () => {
    if (!selectedVideo) return;
    try {
      await deleteVideo(selectedVideo.id);
      setSelectedVideoId(null);
      setSelectedVideo(null);
      await loadVideos();
    } catch (e) {
      setError('Failed to delete video');
    }
  };

  const selectedTorrentsOptions = useMemo(() => {
    return torrents.map((t) => ({
      value: t?.infoHash || t?.id || t?.hash,
      label: t?.name || t?.displayName || t?.infoHash || 'Unnamed torrent'
    }));
  }, [torrents]);

  const addMagnetFromTorrent = async (e) => {
    const val = e.target.value;
    if (!val) return;
    await addMagnet(`magnet:?xt=urn:btih:${val}`);
    e.target.value = '';
  };

  return (
    <div className="videos-page">
      <div className="header">
        <h1>Videos</h1>
        <div className="scope-toggle">
          <button className={scope === 'mine' ? 'active' : ''} onClick={() => setScope('mine')}>My</button>
          <button className={scope === 'public' ? 'active' : ''} onClick={() => setScope('public')}>Public</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="content">
        <div className="left">
          <form onSubmit={handleCreate} className="create-form">
            <h2>Create Video</h2>
            <label>
              Title
              <input
                type="text"
                value={createForm.title}
                onChange={(e) => setCreateForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Enter title"
                required
              />
            </label>
            <label>
              Description
              <textarea
                value={createForm.description}
                onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Optional description"
              />
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                checked={createForm.isPublic}
                onChange={(e) => setCreateForm((f) => ({ ...f, isPublic: e.target.checked }))}
              />
              Public
            </label>
            <div className="magnet-inputs">
              <label>Magnet links (optional)</label>
              {createForm.magnetLinks.map((m, idx) => (
                <div className="magnet-row" key={idx}>
                  <input
                    type="text"
                    value={m}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCreateForm((f) => {
                        const arr = [...f.magnetLinks];
                        arr[idx] = val;
                        return { ...f, magnetLinks: arr };
                      });
                    }}
                    placeholder="magnet:?xt=urn:btih:... or info hash"
                  />
                  <button type="button" onClick={() => {
                    setCreateForm((f) => ({ ...f, magnetLinks: f.magnetLinks.filter((_, i) => i !== idx) }));
                  }}>Remove</button>
                </div>
              ))}
              <button type="button" onClick={() => setCreateForm((f) => ({ ...f, magnetLinks: [...f.magnetLinks, ''] }))}>+ Add Magnet</button>
            </div>
            <button type="submit" className="primary">Create</button>
          </form>

          <div className="list">
            <h2>{scope === 'mine' ? 'My Videos' : 'Public Videos'}</h2>
            {loading ? (
              <p>Loading...</p>
            ) : videos.length === 0 ? (
              <p>No videos found.</p>
            ) : (
              <ul>
                {videos.map((v) => (
                  <li key={v.id} className={selectedVideoId === v.id ? 'active' : ''} onClick={() => setSelectedVideoId(v.id)}>
                    <div className="title">{v.title}</div>
                    <div className={`badge ${v.isPublic ? 'public' : 'private'}`}>{v.isPublic ? 'Public' : 'Private'}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="right">
          {!selectedVideo ? (
            <div className="placeholder">Select a video to manage torrents</div>
          ) : (
            <div className="details">
              <div className="header-row">
                <h2>{selectedVideo.title}</h2>
                <div className="actions">
                  <button onClick={toggleVisibility}>
                    {selectedVideo.isPublic ? 'Make Private' : 'Make Public'}
                  </button>
                  <button className="danger" onClick={handleDeleteVideo}>Delete</button>
                </div>
              </div>
              {selectedVideo.description && <p className="description">{selectedVideo.description}</p>}
              <div className="links">
                <h3>Torrent Links</h3>
                {selectedVideo.torrentLinks?.length ? (
                  <ul className="links-list">
                    {selectedVideo.torrentLinks.map((l) => (
                      <li key={l.id}>
                        <div className="magnet">{l.label || l.infoHash || l.magnetUri}</div>
                        <button onClick={() => removeMagnet(l.id)}>Remove</button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">No magnets attached yet.</p>
                )}

                <div className="add-link">
                  <input type="text" placeholder="magnet:?xt=urn:btih:... or info hash" id="magnetInput" />
                  <button onClick={() => {
                    const input = document.getElementById('magnetInput');
                    const val = input?.value?.trim();
                    if (val) {
                      addMagnet(val);
                      if (input) input.value = '';
                    }
                  }}>Attach Magnet</button>
                </div>

              <div className="attach-existing">
                <label>Attach from existing torrents</label>
                <select onChange={addMagnetFromTorrent} defaultValue="">
                  <option value="" disabled>Select torrent...</option>
                  {selectedTorrentsOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div className="upload-torrent">
                <label>Attach .torrent file</label>
                <div className="upload-row">
                  <input type="file" accept=".torrent,application/x-bittorrent" id="torrentFileInput" />
                  <input type="text" placeholder="Optional label" id="torrentLabelInput" />
                  <button onClick={async () => {
                    const fileInput = document.getElementById('torrentFileInput');
                    const labelInput = document.getElementById('torrentLabelInput');
                    const file = fileInput?.files?.[0];
                    const label = labelInput?.value || '';
                    if (!file) return;
                    try {
                      await uploadTorrentToVideo(selectedVideoId, file, label);
                      if (fileInput) fileInput.value = '';
                      if (labelInput) labelInput.value = '';
                      await loadVideoDetails(selectedVideoId);
                    } catch (e) {
                      console.error(e);
                      setError('Failed to upload torrent file');
                    }
                  }}>Upload & Attach</button>
                </div>
              </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideosPage;