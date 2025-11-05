import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const API_TIMEOUT = 60000;

const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CODE: 'Please enter valid code to analyze.',
  RATE_LIMIT: 'Rate limit exceeded. Please wait a moment before trying again.',
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
  TIMEOUT_ERROR: 'Request timeout. The operation took too long.',
};

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 API Request:', {
        method: config.method.toUpperCase(),
        url: config.url,
        data: config.data,
      });
    }
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ API Response:', {
        url: response.config.url,
        status: response.status,
        data: response.data,
      });
    }
    return response.data.data || response.data;
  },
  (error) => {
    console.error('❌ Response Error:', error);

    let message = ERROR_MESSAGES.UNKNOWN_ERROR;

    if (error.response) {
      const status = error.response.status;
      const errorData = error.response.data;

      switch (status) {
        case 400:
          message = errorData.error || ERROR_MESSAGES.INVALID_CODE;
          break;
        case 429:
          message = ERROR_MESSAGES.RATE_LIMIT;
          break;
        case 500:
          message = ERROR_MESSAGES.SERVER_ERROR;
          break;
        case 503:
          message = 'Service temporarily unavailable. Please try again.';
          break;
        default:
          message = errorData.error || ERROR_MESSAGES.UNKNOWN_ERROR;
      }
    } else if (error.request) {
      if (error.code === 'ECONNABORTED') {
        message = ERROR_MESSAGES.TIMEOUT_ERROR;
      } else {
        message = ERROR_MESSAGES.NETWORK_ERROR;
      }
    }

    const customError = new Error(message);
    customError.originalError = error;
    customError.statusCode = error.response?.status;

    return Promise.reject(customError);
  }
);

export const analyzeCode = async (code, language) => {
  try {
    const response = await api.post('/analyze', {
      code,
      language,
      lines: code.split('\n').length,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const generateDocumentation = async (code, language, docType) => {
  try {
    const response = await api.post('/generate-docs', {
      code,
      language,
      docType,
      lines: code.split('\n').length,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const explainCode = async (code, language) => {
  try {
    const response = await api.post('/explain', {
      code,
      language,
      lines: code.split('\n').length,
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getHistory = async () => {
  try {
    const response = await api.get('/history');
    return response;
  } catch (error) {
    throw error;
  }
};

export const clearHistory = async () => {
  try {
    const response = await api.delete('/history');
    return response;
  } catch (error) {
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getSupportedLanguages = async () => {
  try {
    const response = await api.get('/languages');
    return response;
  } catch (error) {
    throw error;
  }
};

export const isApiReachable = async () => {
  try {
    await checkHealth();
    return true;
  } catch (error) {
    return false;
  }
};

export const getApiBaseUrl = () => API_BASE_URL;

export default api;
