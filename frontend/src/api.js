/**
 * API service for communicating with the backend.
 * Handles authentication, file uploads, and data fetching.
 */

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors (unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Authentication
export const login = async (email, password) => {
  const response = await api.post('/api/auth/login', { email, password });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return response.data;
};

// Faculty endpoints
export const uploadMaterial = async (formData) => {
  const response = await api.post('/api/faculty/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getFacultyMaterials = async () => {
  const response = await api.get('/api/faculty/materials');
  return response.data;
};

// Student endpoints
export const getMaterialStructure = async () => {
  const response = await api.get('/api/student/structure');
  return response.data;
};

export const getUnitsForSubject = async (department, semester, subject) => {
  const response = await api.get('/api/student/units', {
    params: { department, semester, subject },
  });
  return response.data;
};

export const getStudentMaterials = async (department, semester, subject, unit) => {
  const response = await api.get('/api/student/materials', {
    params: { department, semester, subject, unit },
  });
  return response.data;
};

export const sendChatMessage = async (message, language, department, semester, subject, unit) => {
  const response = await api.post('/api/student/chat', {
    message,
    language,
    department,
    semester,
    subject,
    unit,
  });
  return response.data;
};

export const getChatHistory = async (department, semester, subject, unit) => {
  const response = await api.get('/api/student/chat-history', {
    params: { department, semester, subject, unit },
  });
  return response.data;
};

export const clearChatHistory = async (department, semester, subject, unit) => {
  const response = await api.delete('/api/student/chat-history', {
    params: { department, semester, subject, unit },
  });
  return response.data;
};

export const generatePersonalFlashcards = async (department, semester, subject, unit, count = 10) => {
  const response = await api.post('/api/student/generate-flashcards', {
    department,
    semester,
    subject,
    unit,
    count,
  });
  return response.data;
};

export const deletePersonalFlashcards = async (department, semester, subject, unit) => {
  const response = await api.delete('/api/student/flashcards', {
    params: { department, semester, subject, unit },
  });
  return response.data;
};

export const getPdfUrl = (department, semester, subject, unit) => {
  const token = localStorage.getItem('token');
  return `${API_BASE_URL}/api/student/pdf?department=${department}&semester=${semester}&subject=${subject}&unit=${unit}&token=${token}`;
};

export default api;
