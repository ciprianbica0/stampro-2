import { supabase } from "../../lib/supabase";
import type { Offer, CreateOfferRequest } from "../../types/Api";
import { SUPABASE_TABLES } from "../config";

/**
 * Supabase Offers Service
 * Following Clean Architecture - Data Layer adapter for Supabase
 *
 * Implements the Repository pattern for offer operations.
 * All database queries are isolated here, keeping the domain logic clean.
 *
 * Pattern: Adapter (converts Supabase data to domain types)
 */

export const supabaseOffersService = {
  /**
   * Get all offers
   *
   * @returns Array of Offer objects or empty array on error
   * @throws Never throws - returns empty array on error for graceful degradation
   */
  async getOffers(): Promise<Offer[]> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.OFFERS)
        .select("id, title, subtitle, image, stamps")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase error fetching offers:", error);
        return [];
      }

      return (data || []).map((offer) => ({
        id: offer.id,
        title: offer.title,
        subtitle: offer.subtitle ?? undefined,
        image: offer.image ?? undefined,
        stamps: offer.stamps,
      }));
    } catch (err) {
      console.error("Unexpected error fetching offers:", err);
      return [];
    }
  },

  /**
   * Get a single offer by ID
   *
   * @param id - UUID of the offer
   * @returns Offer object or null if not found
   * @throws Never throws - returns null on error
   */
  async getOfferById(id: string): Promise<Offer | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.OFFERS)
        .select("id, title, subtitle, image, stamps")
        .eq("id", id)
        .single();

      if (error) {
        console.error("Supabase error fetching offer by ID:", error);
        return null;
      }

      return {
        id: data.id,
        title: data.title,
        subtitle: data.subtitle ?? undefined,
        image: data.image ?? undefined,
        stamps: data.stamps,
      };
    } catch (err) {
      console.error("Unexpected error fetching offer by ID:", err);
      return null;
    }
  },

  /**
   * Create a new offer
   *
   * @param offer - Offer data to insert
   * @returns Created offer or null on error
   * @throws Never throws - returns null on error
   */
  async createOffer(offer: CreateOfferRequest): Promise<Offer | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.OFFERS)
        .insert([
          {
            title: offer.title,
            stamps: offer.stamps,
            // Default values for optional fields
            subtitle: null,
            image: "https://picsum.photos/200/120",
          },
        ])
        .select("id, title, subtitle, image, stamps")
        .single();

      if (error) {
        console.error("Supabase error creating offer:", error);
        return null;
      }

      return {
        id: data.id,
        title: data.title,
        subtitle: data.subtitle ?? undefined,
        image: data.image ?? undefined,
        stamps: data.stamps,
      };
    } catch (err) {
      console.error("Unexpected error creating offer:", err);
      return null;
    }
  },

  /**
   * Update an existing offer
   *
   * @param id - UUID of the offer
   * @param updates - Partial offer data to update
   * @returns Updated offer or null on error
   * @throws Never throws - returns null on error
   */
  async updateOffer(
    id: string,
    updates: Partial<Omit<Offer, "id">>,
  ): Promise<Offer | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.OFFERS)
        .update({
          ...updates,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select("id, title, subtitle, image, stamps")
        .single();

      if (error) {
        console.error("Supabase error updating offer:", error);
        return null;
      }

      return {
        id: data.id,
        title: data.title,
        subtitle: data.subtitle ?? undefined,
        image: data.image ?? undefined,
        stamps: data.stamps,
      };
    } catch (err) {
      console.error("Unexpected error updating offer:", err);
      return null;
    }
  },

  /**
   * Delete an offer
   *
   * @param id - UUID of the offer
   * @returns true on success, false on error
   * @throws Never throws - returns false on error
   */
  async deleteOffer(id: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from(SUPABASE_TABLES.OFFERS)
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Supabase error deleting offer:", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("Unexpected error deleting offer:", err);
      return false;
    }
  },
};
