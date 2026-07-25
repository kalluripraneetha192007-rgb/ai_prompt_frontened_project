import axios from 'axios';

// Get base URL from environment or default fallback
const BASE_URL = import.meta.env.VITE_API_URL || 'https://your-backend-url.onrender.com';

const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

/**
 * Upload Resume file (PDF or DOCX)
 * @param {FormData} formData - Form data containing the file
 * @param {Function} [onProgress] - Optional progress callback
 */
export const uploadResume = async (formData, onProgress) => {
  try {
    const response = await API.post('/api/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentCompleted);
        }
      },
    });
    return response.data;
  } catch (error) {
    console.warn('API Call Warning [uploadResume]:', error.message);
    throw error;
  }
};

/**
 * Upload Job Description (as text or file payload)
 * @param {Object|FormData} data - Job description payload
 */
export const uploadJobDescription = async (data) => {
  try {
    const isFormData = data instanceof FormData;
    const response = await API.post('/api/job/upload', data, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (error) {
    console.warn('API Call Warning [uploadJobDescription]:', error.message);
    throw error;
  }
};

/**
 * Trigger AI analysis for resume vs job description
 * @param {Object} payload - { resumeId, jobDescriptionText, jobId }
 */
export const analyzeResume = async (payload) => {
  try {
    const response = await API.post('/api/analyze', payload);
    return response.data;
  } catch (error) {
    console.warn('API Call Warning [analyzeResume]:', error.message);
    throw error;
  }
};

/**
 * Fetch full candidate analysis report
 * @param {string} [reportId] - Optional report ID
 */
export const generateReport = async (reportId) => {
  try {
    const response = await API.get('/api/report', {
      params: { id: reportId },
    });
    return response.data;
  } catch (error) {
    console.warn('API Call Warning [generateReport]:', error.message);
    throw error;
  }
};

/**
 * Download report as PDF blob or trigger file download
 * @param {string} [reportId] - Optional report ID
 */
export const downloadReport = async (reportId) => {
  try {
    const response = await API.get('/api/report/download', {
      params: { id: reportId },
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    console.warn('API Call Warning [downloadReport]:', error.message);
    throw error;
  }
};

export default API;
