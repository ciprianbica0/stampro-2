import { describe, it, expect, vi, beforeEach } from 'vitest';
import { supabaseUsersService } from '../src/services/supabase/users';
import { supabase } from '../src/lib/supabase';
import { SUPABASE_TABLES } from '../src/services/config';

// Mock the supabase client
vi.mock('../src/lib/supabase', () => ({
  supabase: {
    from: vi.fn(),
    auth: {
      getUser: vi.fn(),
    }
  },
}));

// Mock AsyncStorage
vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getItem: vi.fn(),
  }
}));

describe('supabaseUsersService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createUser', () => {
    it('should insert a new user to the database', async () => {
      const mockInsert = vi.fn().mockReturnThis();
      const mockSelect = vi.fn().mockReturnThis();
      const mockSingle = vi.fn().mockResolvedValue({
        data: {
          username: 'TestUser',
          type: 'customer'
        },
        error: null,
      });

      (supabase.from as any).mockReturnValue({
        insert: mockInsert,
        select: mockSelect,
        single: mockSingle,
      });

      const newUser = {
        username: 'TestUser',
        type: 'customer' as const,
      };

      const result = await supabaseUsersService.createUser(newUser as any);

      expect(supabase.from).toHaveBeenCalledWith(SUPABASE_TABLES.USERS);
      expect(mockInsert).toHaveBeenCalledWith([newUser]);
      expect(result).toEqual({
        username: 'TestUser',
        type: 'customer',
      });
    });

    it('should handle errors gracefully', async () => {
      const mockInsert = vi.fn().mockReturnThis();
      const mockSelect = vi.fn().mockReturnThis();
      const mockSingle = vi.fn().mockResolvedValue({
        data: null,
        error: { message: 'Insert failed' },
      });

      (supabase.from as any).mockReturnValue({
        insert: mockInsert,
        select: mockSelect,
        single: mockSingle,
      });

      const result = await supabaseUsersService.createUser({
        username: 'TestUser',
        type: 'customer' as const,
      });

      expect(result).toBeNull();
    });
  });

  describe('getUserById', () => {
    it('should fetch a user by ID', async () => {
      const mockSelect = vi.fn().mockReturnThis();
      const mockEq = vi.fn().mockReturnThis();
      const mockSingle = vi.fn().mockResolvedValue({
        data: {
          id: 'user-123',
          username: 'John',
          type: 'customer'
        },
        error: null
      });

      (supabase.from as any).mockReturnValue({
        select: mockSelect,
        eq: mockEq,
        single: mockSingle
      });

      const result = await supabaseUsersService.getUserById('user-123');

      expect(supabase.from).toHaveBeenCalledWith(SUPABASE_TABLES.USERS);
      expect(mockEq).toHaveBeenCalledWith('id', 'user-123');
      expect(result).toEqual({
        id: 'user-123',
        username: 'John',
        type: 'customer'
      });
    });
  });
});
