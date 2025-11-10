import { api } from '../utils/apiClient';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const extractInfoHash = (id) => {
  if (!id) return null;
  const str = String(id);
  if (str.startsWith('magnet:')) {
    const match = str.match(/xt=urn:btih:([a-fA-F0-9]{40})/);
    if (match) return match[1];
    const anyMatch = str.match(/xt=urn:btih:([^&]+)/);
    if (anyMatch) return anyMatch[1];
  }
  if (str.length === 40 && /^[a-fA-F0-9]+$/.test(str)) return str;
  return null;
};

export const listPublicVideos = async () => {
  return api.get(`${API_BASE_URL}/api/videos`);
};

export const listMyVideos = async () => {
  return api.get(`${API_BASE_URL}/api/videos?scope=mine`);
};

export const createVideo = async ({ title, description = '', isPublic = false, magnetLinks = [] }) => {
  return api.post(`${API_BASE_URL}/api/videos`, { title, description, isPublic, magnetLinks });
};

export const getVideo = async (id) => {
  return api.get(`${API_BASE_URL}/api/videos/${id}`);
};

export const addMagnetToVideo = async (videoId, magnetUri, label = '') => {
  // Allow passing infoHash directly; convert to magnet if needed
  const hash = extractInfoHash(magnetUri);
  const magnet = hash && !String(magnetUri).startsWith('magnet:')
    ? `magnet:?xt=urn:btih:${hash}`
    : magnetUri;
  return api.post(`${API_BASE_URL}/api/videos/${videoId}/torrents`, { magnetUri: magnet, label });
};

export const removeMagnetFromVideo = async (videoId, linkId) => {
  return api.delete(`${API_BASE_URL}/api/videos/${videoId}/torrents/${linkId}`);
};

export const updateVideo = async (videoId, data) => {
  return api.put
    ? api.put(`${API_BASE_URL}/api/videos/${videoId}`, data)
    : api.post(`${API_BASE_URL}/api/videos/${videoId}`, data); // Fallback if PUT not available
};

export const deleteVideo = async (videoId) => {
  return api.delete(`${API_BASE_URL}/api/videos/${videoId}`);
};

export const uploadTorrentToVideo = async (videoId, file, label = '') => {
  const form = new FormData();
  form.append('torrentFile', file);
  if (label) form.append('label', label);
  const res = await api.raw(`${API_BASE_URL}/api/videos/${videoId}/torrents/upload`, {
    method: 'POST',
    body: form,
  });
  const data = await res.json();
  if (!data?.success) throw new Error(data?.error || 'Upload failed');
  return data.video;
};