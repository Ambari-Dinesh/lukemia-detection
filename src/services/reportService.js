import api from './api';

// Get paginated reports for the current user
export const getReports = async (page = 1, limit = 10) => {
  const response = await api.get(`/api/reports?page=${page}&limit=${limit}`);
  return response.data;
};

// Get a single report by ID
export const getReportById = async (id) => {
  const response = await api.get(`/api/reports/${id}`);
  return response.data;
};

// Delete a report by ID
export const deleteReport = async (id) => {
  const response = await api.delete(`/api/reports/${id}`);
  return response.data;
};
