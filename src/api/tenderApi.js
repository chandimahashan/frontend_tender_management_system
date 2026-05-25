import axios from 'axios';

const BASE = '/api/tenders';

export const tenderApi = {
  getAll:  ()           => axios.get(BASE),
  getById: (id)         => axios.get(`${BASE}/${id}`),
  search:  (params)     => axios.get(`${BASE}/search`, { params }),
  create:  (data)       => axios.post(BASE, data),
  update:  (id, data)   => axios.put(`${BASE}/${id}`, data),
  remove:  (id)         => axios.delete(`${BASE}/${id}`),
  uploadAttachments: (id, files) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return axios.post(`${BASE}/${id}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

// Map DB status values to badge colours
export const STATUS_COLORS = {
  OPEN:      { bg: '#e6f4ea', text: '#2e7d32', border: '#a5d6a7' },
  CLOSED:    { bg: '#fff3e0', text: '#e65100', border: '#ffcc80' },
  AWARDED:   { bg: '#e3f2fd', text: '#1565c0', border: '#90caf9' },
  CANCELLED: { bg: '#fce4ec', text: '#b71c1c', border: '#f48fb1' },
};

export const CATEGORIES = ['Infrastructure', 'IT & Technology', 'Education', 'Utilities', 'Security', 'Energy', 'Other'];
export const STATUSES    = ['OPEN', 'CLOSED', 'AWARDED', 'CANCELLED'];
