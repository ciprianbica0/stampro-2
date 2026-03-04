export type User = {
  id?: string;
  username: string;
  type: "customer" | "cafe";
  avatar?: string;
};

export type Card = {
  id: string;
  brand: string;
  progress: number;
  target: number;
  stamps: number;
  totalStamps: number;
  // Business branding fields
  logo?: string; // URL to business logo
  businessName?: string; // Full business name
  location?: string; // Business location/address
  brandColor?: string; // Primary brand color (hex)
};

export type Offer = {
  id: string;
  title: string;
  stamps: number;
  image?: string;
  subtitle?: string;
};

export type Cafe = {
  username: string;
  type: string;
};

export type CreateOfferRequest = {
  title: string;
  stamps: number;
  image?: string; // optional image URL (will be saved to `offers.image`)
};

export type HealthResponse = {
  status: string;
  service: string;
};

export type ApiError = {
  response?: {
    data?: unknown;
    status?: number;
    statusText?: string;
  };
  message?: string;
  code?: string;
};
