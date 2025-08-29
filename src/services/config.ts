import axios from 'axios';
import { ApiError } from '../types/Api';

/**
 * API Configuration
 * Following Clean Architecture - this is part of our Data Layer
 * Contains axios instance configuration and endpoint definitions
 */

// API configuration
// For React Native development, localhost doesn't work from device/simulator
// We need to use the actual machine IP address

const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.251:4000/api'  // Development: use your machine's IP
  : 'https://your-production-api.com/api';  // Production: use your deployed API

// Create axios instance with default configuration
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: ApiError) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const API_ENDPOINTS = {
  health: '/health',
  user: '/user',
  userQr: '/user/qr',
  cards: '/cards',
  offers: '/offers',
  cafe: '/cafe',
} as const;

export default API_BASE_URL;
