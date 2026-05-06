# BrainByte

BrainByte is a Vite + React daily puzzle game with streak tracking, leaderboard-style rankings, achievement sharing, PWA metadata, and Firebase Cloud Messaging support for reminder notifications.

## Features

- Daily logic puzzle set with local progress persistence
- Streak, score, completion time, and activity heatmap tracking
- Local leaderboard generated from saved player activity
- Achievement sharing and downloadable social card
- Firebase Messaging notification support
- PWA manifest and install metadata
- Responsive layouts for desktop, tablet, and mobile

## Project Structure

```text
Daily_Puzzle_Game-main/
  Frontend/
    public/
      firebase-messaging-sw.js
      manifest.webmanifest
      brainbyte-logo-removebg-preview.png
    src/
      components/
      pages/
      services/
      utils/
```

## Getting Started

```bash
cd Frontend
npm install
npm run dev
```

The development server runs at `http://localhost:5173` by default.

## Production

```bash
cd Frontend
npm run lint
npm run build
npm run preview
```

The production build is generated in `Frontend/dist/`.

## Notes

- User accounts and game state are stored locally in the browser for this demo app.
- Firebase web configuration is client-side public configuration, not an admin secret.
- Do not commit `.env` files, service account JSON files, `node_modules/`, or `dist/`.
