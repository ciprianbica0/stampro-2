# Stampro: Supabase Migration — Short Summary

Date: October 2, 2025 · Branch: `supabaseMigration`

Purpose: give a quick, readable overview of why and how Stampro was migrated from a small Flask backend + mock data setup to Supabase (Postgres) so a developer can understand the idea and get started quickly.

---

## 1) The idea (high level)

- Replace a lightweight Flask API + local mocks with a managed Supabase backend.
- Frontend (Expo + React Native) now talks directly to Supabase via the JS SDK.
- Benefits: less infra to run, built-in auth, realtime subscriptions, storage, and auto APIs.

---

## 2) Minimal setup (what you need)

- Create a Supabase project and keep the Project URL + Anon key.
- Add environment variables to project (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`).
- Install client packages:

```bash
npm install @supabase/supabase-js react-native-url-polyfill
npx expo install @react-native-async-storage/async-storage
```

---

## 3) Core entities (DB idea)

- users — customer or cafe
- cards — loyalty cards (stamps, total_stamps, progress)
- offers — promos for users
- cafes — cafe profiles

Note: RLS (Row Level Security) is enabled in the example schema; initial policies are permissive for dev and must be tightened when adding auth.

---

## 4) Key code touchpoints (where to look)

- `src/lib/supabase.ts` — Supabase client (createClient + AsyncStorage)
- `src/services/supabase/*.ts` — Repository adapters for each entity (users, cards, offers, cafes)
- `src/services/api.ts` — Facade used by screens (apiService.getCards(), getUser(), etc.)
- `src/components/BackendStatusBanner.tsx` — Health check UI (reads `status_ping`)

Snippet (client):

```typescript
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(process.env.EXPO_PUBLIC_SUPABASE_URL!, process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!, {
  auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true },
});
```

Snippet (facade):

```typescript
export const apiService = {
  async getCards() { return await supabaseCardsService.getCards(); },
  async getUser() { return await supabaseUsersService.getUser(); },
};
```

---

## 5) Quick test (smoke)

1. Start app: `npx expo start`
2. Open Dashboard: you should see a health banner and data loaded from Supabase (user, cards, offers).

If anything is missing, check `.env`, Supabase table data, and RLS policies in the Supabase dashboard.

---

## 6) Where to find the details

- Full SQL and more examples are kept in the repo's original (long) migration doc and in `src/services/supabase/*` files.
- Read `src/services/api.ts` for the unified interface the UI uses.

---

This file is intentionally short — it's the quick map. Ask if you want a 1-page cheatsheet trimmed further to only commands or a single onboarding checklist for a new developer.
