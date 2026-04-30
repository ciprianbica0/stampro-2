import { SERVICE_CONFIG } from "./config";
import type { User, Card, Offer, Cafe, CreateOfferRequest } from "../types/Api";
import { supabaseCafesService } from "./supabase/cafes";
import { supabaseCardsService } from "./supabase/cards";
import { supabaseOffersService } from "./supabase/offers";
import { supabaseUsersService } from "./supabase/users";

const useMocks = __DEV__ && SERVICE_CONFIG.USE_MOCKS_IN_DEV;

const MOCK_USER: User = {
  id: "test-cafe-user",
  username: "TestCoffee",
  type: "cafe",
};

const MOCK_CARD: Card = {
  id: "mock-card-1",
  brand: "Stampro",
  progress: 80,
  target: 100,
  stamps: 8,
  totalStamps: 10,
  businessName: "Stampro Coffee",
  brandColor: "#216B5B",
};

const MOCK_OFFERS: Offer[] = [
  {
    id: "test-offer-1",
    title: "Free Espresso Shot",
    subtitle: "Redeem at 10 stamps",
    stamps: 10,
    image: "https://picsum.photos/400/240?random=1",
  },
];

const MOCK_CAFE: Cafe = {
  username: "TestCoffee",
  type: "cafe",
};

/**
 * API Service Implementation
 * Following Clean Architecture - this is our Data Layer adapter
 *
 * Pattern: Facade
 * This service provides a unified interface to Supabase data sources,
 * hiding implementation details from the presentation layer.
 *
 * Repository Pattern:
 * Each method acts as a repository method, providing a clean interface
 * to external data sources while hiding implementation details.
 * All methods include error handling and return sensible defaults.
 */
export const apiService = {
  /**
   * Get user data from Supabase
   */
  async getUser(): Promise<User> {
    if (useMocks) {
      return MOCK_USER;
    }

    try {
      const user = await supabaseUsersService.getUser();

      if (user) {
        return user;
      }

      // Fallback if no user found
      console.warn("No user found in Supabase, returning default");
      return { username: "Guest", type: "customer" };
    } catch (error) {
      console.error("Failed to fetch user:", error);
      return { username: "Guest", type: "customer" };
    }
  },

  /**
   * Get all loyalty cards from Supabase
   */
  async getCards(): Promise<Card[]> {
    if (useMocks) {
      return [MOCK_CARD];
    }

    try {
      return await supabaseCardsService.getCards();
    } catch (error) {
      console.error("Failed to fetch cards:", error);
      return [];
    }
  },

  /**
   * Get all offers from Supabase
   */
  async getOffers(): Promise<Offer[]> {
    if (useMocks) {
      return MOCK_OFFERS;
    }

    try {
      return await supabaseOffersService.getOffers();
    } catch (error) {
      console.error("Failed to fetch offers:", error);
      return [];
    }
  },

  /**
   * Get offers owned by the currently authenticated cafe (dev wrapper).
   * Will be updated to pass ownerId when DB ownership is added.
   */
  async getCafeOffers(): Promise<Offer[]> {
    if (useMocks) {
      return MOCK_OFFERS;
    }

    try {
      return await supabaseOffersService.getOffersByOwner();
    } catch (error) {
      console.error("Failed to fetch cafe offers:", error);
      return [];
    }
  },

  /**
   * Get cafe info from Supabase
   */
  async getCafe(): Promise<Cafe> {
    if (useMocks) {
      return MOCK_CAFE;
    }

    try {
      const cafe = await supabaseCafesService.getCafe();

      if (cafe) {
        return cafe;
      }

      console.warn("No cafe found in Supabase, returning default");
      return { username: "Default Cafe", type: "cafe" };
    } catch (error) {
      console.error("Failed to fetch cafe:", error);
      return { username: "Default Cafe", type: "cafe" };
    }
  },

  /**
   * Get all cafes from Supabase
   */
  async getCafes(): Promise<Cafe[]> {
    if (useMocks) {
      return [MOCK_CAFE]; // or return some mock array
    }

    try {
      return await supabaseCafesService.getAllCafes();
    } catch (error) {
      console.error("Failed to fetch cafes:", error);
      return [];
    }
  },

  /**
   * Create a new offer in Supabase
   */
  async createOffer(offer: CreateOfferRequest): Promise<Offer> {
    if (useMocks) {
      return {
        id: `mock-offer-${Date.now()}`,
        title: offer.title,
        stamps: offer.stamps,
        subtitle: "Mock offer",
      };
    }

    try {
      const created = await supabaseOffersService.createOffer(offer);

      if (!created) {
        throw new Error("Failed to create offer");
      }

      return created;
    } catch (error) {
      console.error("Failed to create offer:", error);
      throw error;
    }
  },

  /**
   * Delete an offer from Supabase
   */
  async deleteOffer(id: string): Promise<boolean> {
    if (useMocks) {
      return true;
    }

    try {
      return await supabaseOffersService.deleteOffer(id);
    } catch (error) {
      console.error("Failed to delete offer:", error);
      return false;
    }
  },

  /**
   * Get user QR code URL
   * Returns a URL for a QR code image that represents the user's ID
   * For now, uses a placeholder QR code generator
   * TODO: Replace with actual user-specific QR code from Supabase
   */
  getUserQrUrl(): string {
    // Using quickchart.io as a free QR code generator
    // In production, this should be a unique user ID or token
    const userId = "user-stampro-123"; // TODO: Replace with actual user ID from auth
    const qrData = encodeURIComponent(`stampro://user/${userId}`);
    return `https://quickchart.io/qr?text=${qrData}&size=200`;
  },

  /**
   * Process a stamp scan from cafe
   * Simplified version for MVP - adds a stamp to the first card
   */
  async processScan(_customerId: string): Promise<{
    success: boolean;
    message: string;
    card?: Card;
    rewardUnlocked?: boolean;
  }> {
    if (useMocks) {
      return {
        success: true,
        message: "Stamp added! 9/10",
        card: { ...MOCK_CARD, stamps: 9, progress: 90 },
        rewardUnlocked: false,
      };
    }

    try {
      // For MVP: Get the first card and add a stamp to it
      // In production: Get or create card for specific customer and cafe
      const cards = await supabaseCardsService.getCards();

      if (cards.length === 0) {
        return {
          success: false,
          message: "No cards found. Create a loyalty card first.",
        };
      }

      const card = cards[0];
      const updatedCard = await supabaseCardsService.addStampToCard(card.id);

      if (!updatedCard) {
        return {
          success: false,
          message: "Failed to add stamp. Please try again.",
        };
      }

      const rewardUnlocked = updatedCard.stamps >= updatedCard.totalStamps;

      return {
        success: true,
        message: rewardUnlocked
          ? "🎉 Reward unlocked!"
          : `Stamp added! ${updatedCard.stamps}/${updatedCard.totalStamps}`,
        card: updatedCard,
        rewardUnlocked,
      };
    } catch (error) {
      console.error("Failed to process scan:", error);
      return {
        success: false,
        message: "Failed to add stamp. Please try again.",
      };
    }
  },

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<User | null> {
    if (useMocks) {
      return { ...MOCK_USER, id: userId };
    }

    try {
      return await supabaseUsersService.getUserById(userId);
    } catch (error) {
      console.error("Failed to fetch user by ID:", error);
      return null;
    }
  },
};
