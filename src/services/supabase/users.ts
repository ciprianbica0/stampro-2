import { supabase } from "../../lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { User } from "../../types/Api";
import { SUPABASE_TABLES } from "../config";

/**
 * Supabase Users Service
 * Following Clean Architecture - Data Layer adapter for Supabase
 *
 * Implements the Repository pattern for user data operations.
 * All database queries are isolated here, keeping the domain logic clean.
 *
 * Pattern: Adapter (converts Supabase data to domain types)
 */

export const supabaseUsersService = {
  /**
   * Get current user data
   * For now returns the first user (we'll add auth later)
   *
   * @returns User object or null if not found
   * @throws Never throws - returns null on error for graceful degradation
   */
  async getUser(): Promise<User | null> {
    try {
      // 1. Get the authenticated user from Supabase Auth
      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();

      if (authError || !authUser) {
        console.log("No authenticated Supabase user found");
        // Not logged in or error -> fallback to a locally persisted cafe session (we support a simple username/password cafe login)
        try {
          const local = await AsyncStorage.getItem("cafe_session");
          if (local) return JSON.parse(local) as User;
        } catch (e) {
          // ignore
        }
        return null;
      }

      console.log("Auth User Metadata:", JSON.stringify(authUser.user_metadata, null, 2));

      const avatarUrl = authUser.user_metadata?.avatar_url || authUser.user_metadata?.picture || authUser.user_metadata?.image;
      console.log("Found Avatar URL:", avatarUrl);

      // 2. Fetch the user profile from our valid public.users table (use maybeSingle instead of single)
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.USERS)
        .select("id, username, type")
        .eq("id", authUser.id)
        .maybeSingle();

      // If no profile found in database (e.g. first login), use metadata
      if (!data && !error) {
        console.warn("User profile not found in DB, using auth metadata");
        return {
          id: authUser.id,
          username: authUser.user_metadata?.full_name || authUser.user_metadata?.name || authUser.email || "User",
          type: "customer",
          avatar: avatarUrl
        } as User;
      }

      if (error) {
        console.error("Supabase error fetching user profile:", error);
        // Fallback: If auth exists but profile doesn't (rare race condition), return basic info
        return {
          id: authUser.id,
          username: authUser.user_metadata?.full_name || authUser.user_metadata?.name || authUser.email || "User",
          type: "customer",
          avatar: avatarUrl
        } as User;
      }

      let resolvedUsername = authUser.user_metadata?.full_name || authUser.user_metadata?.name || data.username;
      
      // Fix for magic link users where the database trigger sets 'new customer'
      if (resolvedUsername === "new customer" || resolvedUsername === "New Customer") {
        resolvedUsername = authUser.email ? authUser.email.split("@")[0] : "User";
      }

      return {
        ...(data as User),
        username: resolvedUsername,
        avatar: avatarUrl
      };
    } catch (err) {
      console.error("Unexpected error fetching user:", err);
      return null;
    }
  },

  /**
   * Get user by ID (for future auth integration)
   *
   * @param id - UUID of the user
   * @returns User object or null if not found
   * @throws Never throws - returns null on error for graceful degradation
   */
  async getUserById(id: string): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.USERS)
        .select("id, username, type")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Supabase error fetching user by ID:", error);
        return null;
      }

      return data as User;
    } catch (err) {
      console.error("Unexpected error fetching user by ID:", err);
      return null;
    }
  },

  /**
   * Create a new user
   *
   * @param user - User data to insert
   * @returns Created user or null on error
   * @throws Never throws - returns null on error
   */
  async createUser(user: Omit<User, "id">): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.USERS)
        .insert([user])
        .select("username, type")
        .single();

      if (error) {
        console.error("Supabase error creating user:", error);
        return null;
      }

      return data as User;
    } catch (err) {
      console.error("Unexpected error creating user:", err);
      return null;
    }
  },

  /**
   * Update user data
   *
   * @param id - UUID of the user
   * @param updates - Partial user data to update
   * @returns Updated user or null on error
   * @throws Never throws - returns null on error
   */
  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.USERS)
        .update(updates)
        .eq("id", id)
        .select("username, type")
        .single();

      if (error) {
        console.error("Supabase error updating user:", error);
        return null;
      }

      return data as User;
    } catch (err) {
      console.error("Unexpected error updating user:", err);
      return null;
    }
  },
};
