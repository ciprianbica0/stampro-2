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

## Backend Setup

Install backend dependencies and start the Flask server:

```bash
pip install flask flask-cors qrcode[pil]
python backend.py
```

The backend serves mock data and generates a QR code for the mock user at `/user/qr`.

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
