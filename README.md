# stampro

A small Expo-based React Native demo app (TypeScript) — Stampro.

## Prerequisites

- Node.js (16+ recommended)
- npm (or use yarn)
- Expo CLI (optional, install globally for convenience):

```bash
npm install -g expo-cli
```

## Setup

Clone the repo and install dependencies. The project has been migrated to ESLint v9 flat config and uses `eslint-config-universe`.

Install dependencies with plain npm (no --legacy-peer-deps is required for the tested setup):

```bash
git clone <repo-url>
cd stampro
npm install
```

If you run into peer-dependency errors during install on your machine, you can retry with:

```bash
npm install --legacy-peer-deps
```

but that should be a fallback only.

## Backend Setup (Supabase)

**Note:** The Flask backend is deprecated. Backend logic now lives in Supabase (SQL, RPC, and Edge Functions).

### Install Supabase dependencies

```bash
npm i @supabase/supabase-js react-native-url-polyfill
npx expo install @react-native-async-storage/async-storage
```

### Configure environment variables

Add your Supabase credentials to `.env` in the project root:

```env
EXPO_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**Important:** Use only the public anon key, never the service role key.

### Run the SQL setup

Paste the following SQL into your Supabase SQL Editor to create the health check table:

```sql
-- Create the status_ping table
CREATE TABLE public.status_ping (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.status_ping ENABLE ROW LEVEL SECURITY;

-- Create a read-only policy for anonymous users
CREATE POLICY "Allow anonymous read access"
  ON public.status_ping
  FOR SELECT
  TO anon
  USING (true);

-- Seed with one row
INSERT INTO public.status_ping (message)
VALUES ('ok');
```

After installing dependencies you can run the project with Expo:

```bash
npm start
# or
expo start
```

Open the project in Expo Go (scan the QR) or press `a` / `i` in the terminal to open on Android/iOS emulators.

## Helpful commands

- Start (Expo):

```bash
npm start
```

- Web:

```bash
npm run web
```

- Lint (ESLint v9 flat config):

```bash
npm run lint
npm run lint:fix   # auto-fix where possible
```

Notes about linting:

- The project uses a flat ESLint config exported from `eslint.config.mjs` which composes `eslint-config-universe` (native + TypeScript analysis) and Prettier.

- Ignore globs are configured in the flat config using the `ignores` property (no `.eslintignore` file is required).

- Many formatting/style issues are fixable via `npm run lint:fix` (Prettier rules and small import/order fixes).

- To tweak or relax rules (for example `no-void` or `@typescript-eslint/no-explicit-any`) edit `eslint.config.mjs`.

- Type-check (TypeScript):

```bash
npx tsc --noEmit
```

## Notes

- This is a frontend-only demo. Mock data is located in `src/data/mock.ts`.

If anything fails during setup, paste the install output and I can help troubleshoot.
