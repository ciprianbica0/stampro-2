import { describe, it, expect, vi, beforeEach } from 'vitest';
import { supabaseCardsService } from '../src/services/supabase/cards';
import { supabase } from '../src/lib/supabase';
import { SUPABASE_TABLES } from '../src/services/config';

// Mock the supabase client
vi.mock('../src/lib/supabase', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

describe('supabaseCardsService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createCard', () => {
    it('should insert a new card to the database', async () => {
      // Mock supabase behavior
      const mockInsert = vi.fn().mockReturnThis();
      const mockSelect = vi.fn().mockReturnThis();
      const mockSingle = vi.fn().mockResolvedValue({
        data: {
          id: 'test-id',
          brand: 'Cafe Test',
          progress: 0,
          target: 10,
          stamps: 0,
          total_stamps: 10,
        },
        error: null,
      });

      (supabase.from as any).mockReturnValue({
        insert: mockInsert,
        select: mockSelect,
        single: mockSingle,
      });

      const newCard = {
        brand: 'Cafe Test',
        progress: 0,
        target: 10,
        stamps: 0,
        totalStamps: 10,
      };

      const result = await supabaseCardsService.createCard(newCard as any);

      expect(supabase.from).toHaveBeenCalledWith(SUPABASE_TABLES.CARDS);
      expect(mockInsert).toHaveBeenCalledWith([
        {
          brand: 'Cafe Test',
          progress: 0,
          target: 10,
          stamps: 0,
          total_stamps: 10,
        },
      ]);
      expect(mockSelect).toHaveBeenCalledWith('id, brand, progress, target, stamps, total_stamps');
      expect(result).toEqual({
        id: 'test-id',
        brand: 'Cafe Test',
        progress: 0,
        target: 10,
        stamps: 0,
        totalStamps: 10,
      });
    });

    it('should return null on error', async () => {
      const mockInsert = vi.fn().mockReturnThis();
      const mockSelect = vi.fn().mockReturnThis();
      const mockSingle = vi.fn().mockResolvedValue({
        data: null,
        error: { message: 'Database error' },
      });

      (supabase.from as any).mockReturnValue({
        insert: mockInsert,
        select: mockSelect,
        single: mockSingle,
      });

      const result = await supabaseCardsService.createCard({
        brand: 'Cafe Test',
        progress: 0,
        target: 10,
        stamps: 0,
        totalStamps: 10,
      } as any);

      expect(result).toBeNull();
    });
  });

  describe('getCards', () => {
    it('should return mapped cards from the database', async () => {
      const mockSelect = vi.fn().mockReturnThis();
      const mockOrder = vi.fn().mockResolvedValue({
        data: [
          {
            id: 'card-1',
            progress: 50,
            target: 10,
            stamps: 5,
            total_stamps: 10,
            cafes: { username: 'Cafe A', brand_color: '#fff' }
          }
        ],
        error: null
      });

      (supabase.from as any).mockReturnValue({
        select: mockSelect,
        order: mockOrder
      });

      const result = await supabaseCardsService.getCards();
      expect(supabase.from).toHaveBeenCalledWith(SUPABASE_TABLES.CARDS);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        id: 'card-1',
        progress: 50,
        target: 10,
        stamps: 5,
        totalStamps: 10,
        brand: 'Cafe A',
        businessName: 'Cafe A',
        brandColor: '#fff',
      });
    });
  });
});
