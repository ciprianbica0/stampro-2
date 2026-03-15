import { supabase } from "../../lib/supabase";
import type { Card } from "../../types/Api";
import { SUPABASE_TABLES } from "../config";

/**
 * Supabase Cards Service
 * Following Clean Architecture - Data Layer adapter for Supabase
 *
 * Implements the Repository pattern for loyalty card operations.
 * All database queries are isolated here, keeping the domain logic clean.
 *
 * Pattern: Adapter (converts Supabase data to domain types)
 */

export const supabaseCardsService = {
  /**
   * Get all cards for the current user
   * For now returns all cards (we'll add user filtering with auth later)
   *
   * @returns Array of Card objects or empty array on error
   * @throws Never throws - returns empty array on error for graceful degradation
   */
  async getCards(): Promise<Card[]> {
    try {
      // Notice we are asking for cafes(username, brand_color, etc) to automatically do a JOIN
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CARDS)
        .select(`
          id, 
          stamps, 
          total_stamps, 
          cafes (
            username,
            brand_color
          )
        `)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase error fetching cards:", error);
        return [];
      }

      // Map database fields to domain types
      return (data || []).map((card: any) => ({
        id: card.id,
        // Card data
        progress: card.progress,
        target: card.target,
        stamps: card.stamps,
        totalStamps: card.total_stamps,
        
        // Cafe relationship data
        brand: card.cafes?.username || "Unknown Cafe", 
        businessName: card.cafes?.username,
        brandColor: card.cafes?.brand_color,
      }));
    } catch (err) {
      console.error("Unexpected error fetching cards:", err);
      return [];
    }
  },

  /**
   * Get a single card by ID
   *
   * @param id - UUID of the card
   * @returns Card object or null if not found
   * @throws Never throws - returns null on error
   */
  async getCardById(id: string): Promise<Card | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CARDS)
        .select(
          "id, brand, stamps, total_stamps, logo, business_name, location, brand_color",
        )
        .eq("id", id)
        .single();

      if (error) {
        console.error("Supabase error fetching card by ID:", error);
        return null;
      }

      return {
        id: data.id,
        brand: data.brand,
        stamps: data.stamps,
        totalStamps: data.total_stamps,
        logo: data.logo ?? undefined,
        businessName: data.business_name ?? undefined,
        location: data.location ?? undefined,
        brandColor: data.brand_color ?? undefined,
      };
    } catch (err) {
      console.error("Unexpected error fetching card by ID:", err);
      return null;
    }
  },

  /**
   * Update card stamps and progress
   *
   * @param id - UUID of the card
   * @param stamps - New stamp count
   * @returns Updated card or null on error
   * @throws Never throws - returns null on error
   */
  async updateCardStamps(id: string, stamps: number): Promise<Card | null> {
    try {
      // Calculate new progress based on stamps
      const { data: currentCard } = await supabase
        .from(SUPABASE_TABLES.CARDS)
        .select("total_stamps, target")
        .eq("id", id)
        .single();

      if (!currentCard) {
        console.error("Card not found for update");
        return null;
      }

      const progress = Math.round(
        (stamps / currentCard.total_stamps) * currentCard.target,
      );

      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CARDS)
        .update({ stamps, progress, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select(
          "id, brand, progress, target, stamps, total_stamps, logo, business_name, location, brand_color",
        )
        .single();

      if (error) {
        console.error("Supabase error updating card:", error);
        return null;
      }

      return {
        id: data.id,
        brand: data.brand,
        progress: data.progress,
        target: data.target,
        stamps: data.stamps,
        totalStamps: data.total_stamps,
        logo: data.logo ?? undefined,
        businessName: data.business_name ?? undefined,
        location: data.location ?? undefined,
        brandColor: data.brand_color ?? undefined,
      };
    } catch (err) {
      console.error("Unexpected error updating card:", err);
      return null;
    }
  },

  /**
   * Add a stamp to a card
   *
   * @param cardId - UUID of the card
   * @returns Updated card or null on error
   * @throws Never throws - returns null on error
   */
  async addStampToCard(cardId: string): Promise<Card | null> {
    try {
      // Get current card
      const card = await this.getCardById(cardId);
      if (!card) {
        console.error("Card not found for adding stamp");
        return null;
      }

      // Increment stamps (don't exceed total)
      const newStamps = Math.min(card.stamps + 1, card.totalStamps);

      // Update card with new stamp count
      return await this.updateCardStamps(cardId, newStamps);
    } catch (err) {
      console.error("Unexpected error adding stamp to card:", err);
      return null;
    }
  },

  /**
   * Create a new card
   *
   * @param card - Card data to insert (without id)
   * @returns Created card or null on error
   * @throws Never throws - returns null on error
   */
  async createCard(card: Omit<Card, "id">): Promise<Card | null> {
    try {
      const { data, error } = await supabase
        .from(SUPABASE_TABLES.CARDS)
        .insert([
          {
            brand: card.brand,
            progress: card.progress,
            target: card.target,
            stamps: card.stamps,
            total_stamps: card.totalStamps,
          },
        ])
        .select("id, brand, progress, target, stamps, total_stamps")
        .single();

      if (error) {
        console.error("Supabase error creating card:", error);
        return null;
      }

      return {
        id: data.id,
        brand: data.brand,
        progress: data.progress,
        target: data.target,
        stamps: data.stamps,
        totalStamps: data.total_stamps,
      };
    } catch (err) {
      console.error("Unexpected error creating card:", err);
      return null;
    }
  },
};
