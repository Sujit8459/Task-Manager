import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (!error.response || error.code === 'ERR_NETWORK') {
      return Promise.reject(new Error('Something went wrong. Please try again.'));
    }

    if (status === 400 || status === 404 || status >= 500) {
      return Promise.reject(new Error('Something went wrong. Please try again.'));
    }

    return Promise.reject(new Error('Something went wrong. Please try again.'));
  }
);

export default api;
