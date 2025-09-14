# E-Commerce Monorepo (Expo Mobile + Admin + Firebase)

This repository contains a production-ready, cross-platform E-Commerce solution:

- Mobile app: React Native (Expo, TypeScript)
- Admin Web Panel: React + Vite + TypeScript
- Backend: Firebase (Auth, Firestore, Storage, Cloud Functions)
- Payments: Razorpay (default for India) and Stripe
- Push: Expo Notifications + Cloud Functions
- CI: GitHub Actions (lint, test, build, EAS publish)

See detailed instructions at the bottom of this file for development, builds, and deployment.

For full documentation, environment variables, and setup steps, scroll to the "Getting Started" section.

## Repository Structure

```
.
├─ mobile/                     # Expo React Native app (TypeScript)
├─ admin/                      # Vite React admin panel (TypeScript)
├─ firebase/
│  ├─ functions/              # Cloud Functions (TypeScript)
│  ├─ firestore.rules         # Firestore security rules
│  └─ storage.rules           # Storage security rules
├─ scripts/seed.js            # Seed Firestore with sample data
├─ seed/                      # JSON seed data (products, categories, coupons, banners, settings)
└─ .github/workflows/         # CI for lint/test/build and EAS build
```

## Environment Variables

- Mobile: `mobile/.env.example`
- Admin: `admin/.env.example`
- Functions: `firebase/functions/.env.example`

## Firebase Setup (Auth, Firestore, Storage, Functions)

1. Create a Firebase project
2. Enable Auth providers: Email/Password, Phone, Google
3. Create a Web App; copy config to `.env` files
4. Initialize Firestore and Storage; deploy rules:
   - `firebase deploy --only firestore:rules`
   - `firebase deploy --only storage`
5. Functions: set env and deploy:
   - `cd firebase/functions && npm install && npm run deploy`

## Getting Started

Install root deps:

```bash
cd /workspace
npm install
```

Install and run Mobile app:

```bash
cd /workspace/mobile
cp .env.example .env
npm install
npm run start
```

Run Admin locally:

```bash
cd /workspace/admin
cp .env.example .env
npm install
npm run dev
```

Seed Firestore with sample data:

```bash
cd /workspace
export FIREBASE_SERVICE_ACCOUNT=/absolute/path/to/serviceAccount.json
export FIREBASE_PROJECT_ID=your-project-id
node scripts/seed.js
```

Run tests:

```bash
cd /workspace/mobile
npm test
```

Run CI locally (lint + test + admin build):

```bash
cd /workspace
npm run lint
npm test --workspaces --if-present
cd admin && npm run build
```

### EAS/Expo Build

Use GitHub Action `EAS Build` with `EXPO_TOKEN` secret or run locally:

```bash
cd /workspace/mobile
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```


