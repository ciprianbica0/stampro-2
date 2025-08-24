# stamply

A small Expo-based React Native demo app (TypeScript) — Stamply.

## Prerequisites

- Node.js (16+ recommended)
- npm (or use yarn)
- Expo CLI (optional, install globally for convenience):

```bash
npm install -g expo-cli
```

## Setup

Clone the repo and install dependencies. If you hit peer-dependency errors, use the legacy flag shown below (this repo pins some packages for Expo compatibility):

```bash
git clone <repo-url>
cd stamply
npm install --legacy-peer-deps
```

After install you can run the project with Expo:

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

- Lint (ESLint):

```bash
npm run lint
npm run lint:fix   # auto-fix where possible
```

- Type-check (TypeScript):

```bash
npx tsc --noEmit
```

## Notes

- This is a frontend-only demo. Mock data is located in `src/data/mock.ts`.
- If you prefer not to use the `--legacy-peer-deps` flag, try resolving peer versions or use `yarn`.

If anything fails during setup, paste the install output and I can help troubleshoot.
