export interface User {
  username: string;
  type: 'customer' | 'cafe';
}

export interface Card {
  id: string;
  brand: string;
  progress: number;
  target: number;
  stamps: number;
  totalStamps: number;
}

export interface Offer {
  id: string;
  title: string;
  stamps: number;
  image?: string;
  subtitle?: string;
}

export interface Cafe {
  username: string;
  type: string;
}

export interface CreateOfferRequest {
  title: string;
  stamps: number;
}

export interface HealthResponse {
  status: string;
  service: string;
}

export interface ApiError {
  response?: {
    data?: unknown;
    status?: number;
    statusText?: string;
  };
  message?: string;
  code?: string;
}
