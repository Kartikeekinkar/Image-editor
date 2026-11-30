import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * API client for backend communication
 */
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds for large file uploads
});

/**
 * Upload image to ImageKit via backend
 * @param {string} imageData - Base64 encoded image data
 * @param {string} fileName - File name
 * @returns {Promise} Upload response with image URL
 */
export const uploadImage = async (imageData, fileName) => {
  try {
    const response = await apiClient.post('/api/images/upload', {
      imageData,
      fileName,
    });
    return response.data;
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};

/**
 * Delete image from ImageKit
 * @param {string} fileId - File ID
 * @returns {Promise} Delete response
 */
export const deleteImage = async (fileId) => {
  try {
    const response = await apiClient.post('/api/images/delete', {
      fileId,
    });
    return response.data;
  } catch (error) {
    console.error('Delete error:', error);
    throw error;
  }
};

/**
 * Get authentication token
 * @returns {Promise} Auth token response
 */
export const getAuthToken = async () => {
  try {
    const response = await apiClient.get('/api/images/auth-token');
    return response.data;
  } catch (error) {
    console.error('Auth token error:', error);
    throw error;
  }
};

/**
 * Check backend health
 * @returns {Promise} Health check response
 */
/**
 * Save edited image to ImageKit via backend
 * @param {string} imageData - Base64 encoded edited image
 * @param {string} fileName - File name for edited image
 * @returns {Promise} Save response
 */
export const saveEditedImage = async (imageData, fileName) => {
  try {
    const response = await apiClient.post('/api/images/upload', {
      imageData,
      fileName,
    });
    return response.data;
  } catch (error) {
    console.error('Save error:', error);
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await apiClient.get('/api/health');
    return response.data;
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
};

export default apiClient;
