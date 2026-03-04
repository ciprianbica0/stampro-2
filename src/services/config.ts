/**
 * Service Configuration
 * Following Clean Architecture - this is part of our Data Layer
 *
 * Central configuration for all data services.
 * Contains constants for database table names and service settings.
 */

/**
 * Supabase table names
 * Central source of truth for database table references
 *
 * Using constants ensures:
 * - No typos in table names
 * - Easy refactoring if table names change
 * - Type safety with 'as const'
 * - Single source of truth (DRY principle)
 */
export const SUPABASE_TABLES = {
  USERS: "users",
  CARDS: "cards",
  OFFERS: "offers",
  CAFES: "cafes",
  STATUS_PING: "status_ping",
} as const;

/**
 * Service configuration options
 */
export const SERVICE_CONFIG = {
  // Default timeout for operations (in ms)
  DEFAULT_TIMEOUT: 10000,

  // Whether to use mock data in development
  USE_MOCKS_IN_DEV: false,

  // Delay for mock data responses (in ms)
  MOCK_DELAY: 400,
} as const;
