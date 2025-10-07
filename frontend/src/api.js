import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🔄 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API functions
export const simulationAPI = {
  // Run ROI simulation
  simulate: (data) => api.post('/simulate', data),
};

export const scenarioAPI = {
  // Save a scenario
  save: (data) => api.post('/scenarios', data),
  
  // Get all scenarios
  getAll: () => api.get('/scenarios'),
  
  // Get scenario by ID
  getById: (id) => api.get(`/scenarios/${id}`),
  
  // Delete scenario
  delete: (id) => api.delete(`/scenarios/${id}`),
};

export const reportAPI = {
  // Generate report
  generate: (data) => api.post('/report/generate', data, {
    responseType: 'blob'
  }),
};

// Health check
export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
