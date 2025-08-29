// Main API service exports
// This serves as the public interface for the Data Layer
// Following Clean Architecture - this is our Data Layer entry point

export { apiService } from './api';
export { apiClient, API_ENDPOINTS } from './config';

// Re-export types for convenience
export type { 
  User, 
  Card, 
  Offer, 
  Cafe, 
  CreateOfferRequest, 
  HealthResponse,
  ApiError 
} from '../types/Api';
