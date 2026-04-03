import api from './api';

// Analyze by image URL
export const analyzeByUrl = async (imageUrl) => {
  const response = await api.post('/api/analyze', { image_url: imageUrl });
  return response.data;
};

// Analyze by file upload (multipart/form-data)
export const analyzeByFile = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const response = await api.post('/api/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
