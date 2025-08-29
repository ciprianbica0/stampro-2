import { apiClient, API_ENDPOINTS } from '../config/api';
import type { 
  User, 
  Card, 
  Offer, 
  Cafe, 
  CreateOfferRequest, 
  HealthResponse 
} from '../types/Api';

// API service methods using axios
export const apiService = {
  // Get user data
  async getUser(): Promise<User> {
    const response = await apiClient.get<User>(API_ENDPOINTS.user);
    return response.data;
  },

  // Get loyalty cards
  async getCards(): Promise<Card[]> {
    const response = await apiClient.get<Card[]>(API_ENDPOINTS.cards);
    return response.data;
  },

  // Get offers
  async getOffers(): Promise<Offer[]> {
    const response = await apiClient.get<Offer[]>(API_ENDPOINTS.offers);
    return response.data;
  },

  // Get cafe info
  async getCafe(): Promise<Cafe> {
    const response = await apiClient.get<Cafe>(API_ENDPOINTS.cafe);
    return response.data;
  },

  // Create new offer
  async createOffer(offer: CreateOfferRequest): Promise<Offer> {
    const response = await apiClient.post<Offer>(API_ENDPOINTS.offers, offer);
    return response.data;
  },

  // Health check
  async getHealth(): Promise<HealthResponse> {
    const response = await apiClient.get<HealthResponse>(API_ENDPOINTS.health);
    return response.data;
  },

  // Get user QR code URL (for images)
  getUserQrUrl(): string {
    return `${apiClient.defaults.baseURL}${API_ENDPOINTS.userQr}`;
  },
};
