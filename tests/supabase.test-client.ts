/**
 * Supabase client for integration tests.
 *
 * Uses the standard in-memory storage instead of React Native AsyncStorage
 * and skips the react-native-url-polyfill import. This keeps the integration
 * test environment free of React Native's Flow-typed source files which
 * Vitest's bundler cannot parse.
 *
 * Reads credentials from the same .env file used by the app.
 */
import { createClient } from '@supabase/supabase-js';
import { loadEnv } from 'vite';

const env = loadEnv('', process.cwd(), '');

const supabaseUrl = env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase env vars. Ensure EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are set in your .env file.',
  );
}

export const supabaseTestClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Use a simple in-memory store — no AsyncStorage needed in Node
    storage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});
