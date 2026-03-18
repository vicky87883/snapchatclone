# Snapclone (Expo + React Navigation + Firebase)

This project uses **classic React Navigation** (`App.jsx` + `src/navigation/*`) and Firebase Auth/Firestore.

## Setup

1. Install dependencies

```bash
npm ci
```

2. Configure Firebase env vars

```bash
cp .env.example .env
```

Fill in the `EXPO_PUBLIC_FIREBASE_*` values from your Firebase project settings.

3. Run

```bash
npx expo start
```

For web (specific port):

```bash
npx expo start --web --port 8086
```

## Notes

- The app will throw a clear error on startup if required Firebase env vars are missing.
- Don’t commit `.env` (it’s ignored via `.gitignore`).
