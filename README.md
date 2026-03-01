# Stampro

A React Native loyalty card app built with Expo and Supabase.

> ⚠️ **Expo Go will NOT work.** This app uses native Google Sign-In libraries.
> You must run `npm run android` to build the app.

---

## Prerequisites

- Node.js 18+
- npm
- Android Studio + Android SDK
- A physical Android device or emulator with Google Play Services

---

## First-time Setup

### 1. Clone and install dependencies

```bash
git clone <repo-url>
cd stampro
npm install
```

### 2. Set up environment variables

Copy the example env file and fill in the values (ask the team for these):

```bash
copy .env.example .env
```

| Variable | Where to get it |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API |
| `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Ask the team |
| `SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET` | Ask the team |

### 3. Register your SHA-1 with Google (required for Google Sign-In)

Google Sign-In uses your machine's local Android debug keystore to verify you
as a trusted developer. Every machine generates a different keystore, so your
SHA-1 must be added to the Google Cloud Console or you will get **Error 10**.

**Step 1:** Build the app once to generate the Android folder and your local keystore:

```bash
npm run android
```

**Step 2:** Once the build finishes, open a new terminal and run:

```bash
cd android
.\gradlew signingReport
```

**Step 3:** Look for the `Variant: debug` block and copy the `SHA1` value:

```
Variant: debug
Config: debug
Store: C:\...\android\app\debug.keystore
Alias: androiddebugkey
SHA1: XX:XX:XX:XX:...
```

**Step 4:** Send the SHA1 to the team. They will add it to the Android OAuth
Client in [Google Cloud Console](https://console.cloud.google.com/apis/credentials).

**Step 5:** Once confirmed, you are ready to go. You only need to do this once per machine.

---

## Running the App

```bash
npm run android
```

---

## Helpful Commands

```bash
npm run android      # Build and run on Android
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix lint issues
npx tsc --noEmit     # Type-check without building
```

---

## Architecture

- **Frontend:** React Native + Expo (TypeScript)
- **Backend:** Supabase (Auth, Database, Edge Functions)
- **Auth:** Google Sign-In via `@react-native-google-signin/google-signin` + Supabase ID token verification
- **Styling:** twrnc (Tailwind for React Native)

---

## Notes

- Mock data is located in `src/data/mock.ts`
- Set `EXPO_PUBLIC_MOCK_AUTH=true` in your `.env` to bypass Google Sign-In during development
- The `android/` and `ios/` folders are git-ignored and generated locally on each machine

If anything fails during setup, paste the error and ask the team for help.