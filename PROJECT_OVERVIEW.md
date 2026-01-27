# Stampro - Project Overview

## 1. Problem Statement
**The Challenge:** 
Small cafes and businesses struggle with managing physical loyalty cards (lost cards, printing costs, lack of analytics). Customers find carrying multiple paper cards inconvenient and easy to lose.

**The Solution:** 
**Stampro** is a digital loyalty application that streamlines the reward experience.
*   **For Customers:** A single mobile app to collect digital stamps via QR codes, track progress, and redeem rewards.
*   **For Businesses (Cafes):** A simple mobile interface to issue stamps, manage offers, and engage customers without expensive hardware.

## 2. Technical Stack

### **Frontend / Mobile**
*   **Framework:** **React Native** (v0.79.5) with **Expo** (v53.0.22)
*   **Language:** **TypeScript**
*   **Styling:** **Tailwind CSS** (via `twrnc`)
*   **Navigation:** React Navigation (Native Stack + Bottom Tabs)
*   **Device Features:** 
    *   **Camera:** `expo-camera` for scanning QR codes.
    *   **Secure Storage:** `expo-secure-store` (implied for auth tokens).
    *   **QR Generation:** `react-native-qrcode-svg`.

### **Backend & Infrastructure**
*   **Platform:** **Supabase** (BaaS - Backend as a Service)
*   **Database:** PostgreSQL
*   **Authentication:** Supabase Auth (Email/Password)
*   **Security:** Row Level Security (RLS) policies implemented in the database to secure user and cafe data.
*   **Legacy Note:** A Flask backend was previously considered but has been fully replaced by Supabase.

## 3. Implementation Status (Current State)

The project is currently in the **MVP (Minimum Viable Product)** phase, focusing on the core "Scan & Stamp" loop.

### ✅ Implemented Features
*   **User Authentication:** 
    *   Sign up and Login flows using Supabase Auth.
    *   Session persistence via `AuthContext`.
*   **Dual-Role Interface:**
    *   **Customer Role:** View personal QR code for identification.
    *   **Cafe Role:** Access to camera scanner to verify customers and issue stamps.
*   **QR Code Handling:**
    *   Dynamic QR generation for users.
    *   Functional QR scanning for cafes (`Scan.tsx`).
*   **Loyalty Logic:**
    *   Scanning a user's QR code successfully triggers the stamp addition process.
    *   Basic validation to ensure the user exists before stamping.
*   **Dashboard:**
    *   Basic views for managing Cards and Offers (`Cards.tsx`, `Offers.tsx`).

### 🚧 In Progress / Roadmap
*   **Security Hardening:** Final verification of RLS policies for all tables (`cards`, `offers`, `users`).
*   **End-to-End Testing:** validating the full flow from Sign Up -> Scan -> Redemption.
*   **UI Polish:** Enhancing the visual consistencies across screens (using Tailwind).
*   **Pilot Launch:** Preparing for deployment via Expo EAS.

## 4. Project Structure (Key Directories)
*   `src/components`: UI building blocks (CafeScanner, CustomerQR).
*   `src/screens`: Main application views (Scan, Dashboard, Login).
*   `src/services`: Supabase integration and API logic.
*   `src/types`: TypeScript definitions for database entities.
