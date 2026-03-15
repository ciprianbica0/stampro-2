export type User = {
  id?: string;
  username: string;
  type: "customer" | "cafe";
  avatar?: string;
};

export type Card = {
  id: string; // The Card ID (or a virtual ID like "virtual-cafe-123" if not started yet)
  cafeId?: string; // Link to the cafe
  
  // Progress Data
  stamps: number;
  totalStamps: number;
  target: number;
  progress: number; // 0 to 100 percentage
  
  // UI / Branding Data (Populated from the Cafe table)
  brand: string;
  businessName?: string; 
  logo?: string; 
  location?: string; 
  brandColor?: string; 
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
  stamp_target?: number;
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
