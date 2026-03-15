import { supabase } from "../../lib/supabase";
import type { Cafe } from "../../types/Api";
import { SUPABASE_TABLES } from "../config";

/**
 * Supabase Cafes Service
 * Following Clean Architecture - Data Layer adapter for Supabase
 *
 * Implements the Repository pattern for cafe operations.
 * All database queries are isolated here, keeping the domain logic clean.
 *
 * Pattern: Adapter (converts Supabase data to domain types)
 */

export const supabaseCafesService = {
  /**
   * Get cafe data
   * For now returns the first cafe (we'll add proper selection later)
   *
   * @returns Cafe object or null if not found
   * @throws Never throws - returns null on error for graceful degradation
   */
  async getCafe(): Promise<Cafe | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CAFES)
        .select("username, type")
        .limit(1)
        .single();

      if (error) {
        console.error("Supabase error fetching cafe:", error);
        return null;
      }

      return data as Cafe;
    } catch (err) {
      console.error("Unexpected error fetching cafe:", err);
      return null;
    }
  },

  /**
   * Get cafe by ID
   *
   * @param id - UUID of the cafe
   * @returns Cafe object or null if not found
   * @throws Never throws - returns null on error
   */
  async getCafeById(id: string): Promise<Cafe | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CAFES)
        .select("username, type")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Supabase error fetching cafe by ID:", error);
        return null;
      }

      return data as Cafe;
    } catch (err) {
      console.error("Unexpected error fetching cafe by ID:", err);
      return null;
    }
  },

  /**
   * Get all cafes
   *
   * @returns Array of Cafe objects or empty array on error
   * @throws Never throws - returns empty array on error
   */
  async getAllCafes(): Promise<Cafe[]> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CAFES)
        .select("username, type,stamp_target")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase error fetching all cafes:", error);
        return [];
      }

      return (data || []) as Cafe[];
    } catch (err) {
      console.error("Unexpected error fetching all cafes:", err);
      return [];
    }
  },

  /**
   * Create a new cafe
   *
   * @param cafe - Cafe data to insert
   * @returns Created cafe or null on error
   * @throws Never throws - returns null on error
   */
  async createCafe(cafe: Cafe): Promise<Cafe | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CAFES)
        .insert([cafe])
        .select("username, type")
        .single();

      if (error) {
        console.error("Supabase error creating cafe:", error);
        return null;
      }

      return data as Cafe;
    } catch (err) {
      console.error("Unexpected error creating cafe:", err);
      return null;
    }
  },

  /**
   * Update cafe data
   *
   * @param id - UUID of the cafe
   * @param updates - Partial cafe data to update
   * @returns Updated cafe or null on error
   * @throws Never throws - returns null on error
   */
  async updateCafe(id: string, updates: Partial<Cafe>): Promise<Cafe | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CAFES)
        .update(updates)
        .eq("id", id)
        .select("username, type")
        .single();

      if (error) {
        console.error("Supabase error updating cafe:", error);
        return null;
      }

      return data as Cafe;
    } catch (err) {
      console.error("Unexpected error updating cafe:", err);
      return null;
    }
  },
};
