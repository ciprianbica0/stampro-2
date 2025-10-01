/**
 * Services Public API
 * Following Clean Architecture - this is the Data Layer entry point
 *
 * This file serves as the Facade for all data operations.
 * Components should import from here, not from individual service files.
 *
 * Example usage:
 *   import { apiService } from '../services';
 *   const user = await apiService.getUser();
 */

// Main service facade (used by UI components)
export { apiService } from "./api";

// Configuration constants
export { SUPABASE_TABLES, SERVICE_CONFIG } from "./config";

// Individual Supabase services (for advanced usage)
export { supabaseUsersService } from "./supabase/users";
export { supabaseCardsService } from "./supabase/cards";
export { supabaseOffersService } from "./supabase/offers";
export { supabaseCafesService } from "./supabase/cafes";

// Re-export types for convenience
export type {
  User,
  Card,
  Offer,
  Cafe,
  CreateOfferRequest,
  HealthResponse,
  ApiError,
} from "../types/Api";
