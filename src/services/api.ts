import { apiClient, API_ENDPOINTS } from "./config";
import { MOCK_USER, MOCK_OFFERS, MOCK_CARDS, MOCK_CAFE } from "../data/mock";
import type {
  User,
  Card,
  Offer,
  Cafe,
  CreateOfferRequest,
  HealthResponse,
} from "../types/Api";

// Whether to use local mocks. Default true in dev to avoid depending on backend.
const USE_MOCKS = typeof __DEV__ !== "undefined" ? __DEV__ : true;

const sleep = (ms = 400) => new Promise((res) => setTimeout(res, ms));

/**
 * API Service Implementation
 * Following Clean Architecture - this is our Data Layer adapter
 *
 * This implements the Repository pattern, providing a clean interface
 * to external data sources while hiding implementation details.
 * All methods include error handling and return sensible defaults.
 */
export const apiService = {
  // Get user data
  async getUser(): Promise<User> {
    try {
      if (USE_MOCKS) {
        await sleep();
        return MOCK_USER;
      }

      const response = await apiClient.get<User>(API_ENDPOINTS.user);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch user:", error);
      // Return default user on error to maintain type safety
      return { username: "Guest", type: "customer" };
    }
  },

  // Get loyalty cards
  async getCards(): Promise<Card[]> {
    try {
      if (USE_MOCKS) {
        await sleep();
        return MOCK_CARDS;
      }

      const response = await apiClient.get<Card[]>(API_ENDPOINTS.cards);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch cards:", error);
      // Return empty array on error to maintain type safety
      return [];
    }
  },

  // Get offers
  async getOffers(): Promise<Offer[]> {
    try {
      if (USE_MOCKS) {
        await sleep();
        return MOCK_OFFERS;
      }

      const response = await apiClient.get<Offer[]>(API_ENDPOINTS.offers);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch offers:", error);
      // Return empty array on error to maintain type safety
      return [];
    }
  },

  // Get cafe info
  async getCafe(): Promise<Cafe> {
    try {
      if (USE_MOCKS) {
        await sleep();
        return MOCK_CAFE;
      }

      const response = await apiClient.get<Cafe>(API_ENDPOINTS.cafe);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch cafe:", error);
      // Return default cafe on error to maintain type safety
      return { username: "Default Cafe", type: "cafe" };
    }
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
