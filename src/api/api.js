import axios from 'axios';

const API_URL = 'https://wedev-api.sky.pro/api';

// Бэкенд принимает JSON только с Content-Type, отличным от application/json:
// с application/json он отвечает 400 «уберите его», поэтому шлём text/plain.
export const JSON_CONTENT_TYPE = 'text/plain;charset=UTF-8';

export const getToken = () => localStorage.getItem('token');

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  if (config.skipAuth) {
    return config;
  }

  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let sessionExpiredHandler = null;

export const registerSessionExpiredHandler = (handler) => {
  sessionExpiredHandler = handler;

  return () => {
    if (sessionExpiredHandler === handler) {
      sessionExpiredHandler = null;
    }
  };
};

export const notifySessionExpired = () => {
  if (sessionExpiredHandler) {
    sessionExpiredHandler();
  }
};

export const getApiErrorMessage = (error, fallback) => {
  const responseData = error?.response?.data;

  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData;
  }

  if (responseData && typeof responseData === 'object') {
    if (typeof responseData.error === 'string' && responseData.error.trim()) {
      return responseData.error;
    }

    if (typeof responseData.message === 'string' && responseData.message.trim()) {
      return responseData.message;
    }
  }

  return fallback;
};
