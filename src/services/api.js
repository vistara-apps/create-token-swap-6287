import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: 'https://api.socialconnect.com/v1', // This would be a real API endpoint in production
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response && error.response.status === 401) {
      // Clear local storage and redirect to login
      localStorage.removeItem('auth-token');
      localStorage.removeItem('social-user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Mock API responses for development
const mockResponses = {
  login: (data) => {
    return {
      user: {
        id: '1',
        name: 'John Doe',
        username: 'johndoe',
        email: data.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
        bio: 'Software developer and tech enthusiast',
        followers: [],
        following: []
      },
      token: 'mock-jwt-token'
    };
  },
  register: (data) => {
    return {
      user: {
        id: Date.now().toString(),
        name: data.name,
        username: data.username,
        email: data.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
        bio: '',
        followers: [],
        following: []
      },
      token: 'mock-jwt-token'
    };
  },
  getPosts: () => {
    return {
      posts: []
    };
  }
};

// Helper function to simulate API calls in development
const mockApiCall = (endpoint, data = {}, delay = 500) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (mockResponses[endpoint]) {
        resolve({ data: mockResponses[endpoint](data) });
      } else {
        resolve({ data: {} });
      }
    }, delay);
  });
};

export { api, mockApiCall };
export default api;

