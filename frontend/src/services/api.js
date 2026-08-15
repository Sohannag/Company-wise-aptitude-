import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token from localStorage to all outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('placement_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercept 401 unauthorized errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token if invalid
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/test/')) {
        // localStorage.removeItem('placement_token');
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  demoLogin: () => api.post('/auth/demo'),
  getMe: () => api.get('/auth/me'),
};

export const questionAPI = {
  getQuestions: (params) => api.get('/questions', { params }),
  getQuestionStats: () => api.get('/questions/stats/summary'),
  getQuestionById: (id) => api.get(`/questions/${id}`),
};

export const testAPI = {
  generateTest: (params) => api.get('/tests/generate', { params }),
  submitTest: (payload) => api.post('/tests/submit', payload),
  getAttemptById: (id) => api.get(`/tests/attempt/${id}`),
  getHistory: (params) => api.get('/tests/history', { params }),
};

export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
};

export default api;
