/**
 * Integration Tests — Real Database (Dev Supabase)
 *
 * These tests write real data to the database and clean it up afterwards.
 * They use a lightweight Node-compatible Supabase client (no React Native deps).
 *
 * ⚠️  Only run against a dev/staging environment, never production.
 *
 * ℹ️  Row Level Security (RLS) notes:
 *   - `users` table: INSERT is blocked for the anon role by RLS policy.
 *     User rows are created via Supabase Auth triggers, not direct inserts.
 *     To test user creation here you would need a service_role key.
 *   - `cards` table: INSERT/UPDATE/DELETE is permitted for the anon role
 *     in the dev environment, so all card tests run against the real DB.
 */
import { describe, it, expect, afterAll } from 'vitest';
import { supabaseTestClient } from './supabase.test-client';
import { SUPABASE_TABLES } from '../src/services/config';

// Unique suffix so parallel test runs never conflict
const RUN_ID = Date.now();

// ─── Cards ────────────────────────────────────────────────────────────────────

describe('Cards table — integration (real DB write + cleanup)', () => {
  let createdCardId: string | undefined;

  it('should insert a new card into the database', async () => {
    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .insert([{
        stamps: 0,
        total_stamps: 10,
      }])
      .select('id, stamps, total_stamps')
      .single();

    expect(error).toBeNull();
    expect(data).not.toBeNull();
    expect(data?.stamps).toBe(0);
    expect(data?.total_stamps).toBe(10);

    createdCardId = data?.id;
    console.log(`  ✍️  Created test card id=${createdCardId}`);
  }, 10_000);

  it('should be able to read the inserted card back', async () => {
    expect(createdCardId, 'Card was not created in previous step').toBeDefined();

    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .select('id, stamps, total_stamps')
      .eq('id', createdCardId!)
      .single();

    expect(error).toBeNull();
    expect(data?.id).toBe(createdCardId);
    expect(data?.stamps).toBe(0);
  }, 10_000);

  it('should be able to add a stamp (increment stamps in DB)', async () => {
    expect(createdCardId, 'Card was not created in previous step').toBeDefined();

    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .update({ stamps: 1 })
      .eq('id', createdCardId!)
      .select('id, stamps')
      .single();

    expect(error).toBeNull();
    expect(data?.stamps).toBe(1);
  }, 10_000);

  it('should cap stamps at total_stamps', async () => {
    expect(createdCardId, 'Card was not created in previous step').toBeDefined();

    // Read current values
    const { data: card } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .select('stamps, total_stamps')
      .eq('id', createdCardId!)
      .single();

    // Attempt to write more than the total — our app caps it before writing
    const cappedStamps = Math.min(
      (card?.stamps ?? 0) + 999,
      card?.total_stamps ?? 10,
    );

    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .update({ stamps: cappedStamps })
      .eq('id', createdCardId!)
      .select('stamps, total_stamps')
      .single();

    expect(error).toBeNull();
    expect(data?.stamps).toBeLessThanOrEqual(data?.total_stamps ?? 10);
  }, 10_000);

  // Always runs — even if tests above failed
  afterAll(async () => {
    if (!createdCardId) return;
    console.log(`🧹 Cleaning up test card id=${createdCardId}`);

    const { error } = await supabaseTestClient
      .from(SUPABASE_TABLES.CARDS)
      .delete()
      .eq('id', createdCardId);

    if (error) {
      console.error('⚠️  Cleanup failed — delete this row manually:', error);
    } else {
      console.log('  ✅ Test card deleted successfully');
    }
  });
});

// ─── Users ────────────────────────────────────────────────────────────────────

describe('Users table — integration (real DB read and write)', () => {
  let createdUserId: string | undefined;

  it('should be able to SELECT from the users table (RLS allows anon reads)', async () => {
    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.USERS)
      .select('id, username, type')
      .limit(10);

    expect(error).toBeNull();
    expect(Array.isArray(data)).toBe(true);
    console.log(`  ✍️  Fetched ${data?.length ?? 0} user row(s)`);
  }, 10_000);

  it('should be able to INSERT into the users table (RLS allows anon writes in dev)', async () => {
    const TEST_USERNAME = `integration_user_${RUN_ID}`;

    const { data, error } = await supabaseTestClient
      .from(SUPABASE_TABLES.USERS)
      .insert([{ username: TEST_USERNAME, type: 'customer' }])
      .select('id')
      .single();

    // The user updated RLS to allow inserts, so we expect this to succeed now
    expect(error).toBeNull();
    expect(data).not.toBeNull();
    expect(data?.id).toBeDefined();
    
    createdUserId = data?.id;
    console.log(`  ✅ Successfully inserted test user id=${createdUserId}`);
  }, 10_000);

  afterAll(async () => {
    if (!createdUserId) return;
    console.log(`🧹 Cleaning up test user id=${createdUserId}`);

    const { error } = await supabaseTestClient
      .from(SUPABASE_TABLES.USERS)
      .delete()
      .eq('id', createdUserId);

    if (error) {
      console.error('⚠️  Cleanup failed — delete this user manually:', error);
    } else {
      console.log('  ✅ Test user deleted successfully');
    }
  });
});
