# BrainByte Frontend

BrainByte is a responsive React puzzle app built with Vite. It focuses on daily puzzle engagement, streak retention, local leaderboard competition, achievement sharing, and optional Firebase Messaging reminders.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Production Checklist

- `npm run lint` passes.
- `npm run build` passes.
- `npm run preview` serves the production build.
- `/firebase-messaging-sw.js` is served from `public/` as plain JavaScript.
- `/manifest.webmanifest` and `/brainbyte-logo-removebg-preview.png` are available from the site root.

## Notification System

- Firebase Messaging registration uses `/firebase-messaging-sw.js`.
- Reminder notifications use the user's saved reminder frequency.
- Duplicate active-session reminder intervals are cleared before a new interval is scheduled.
- The messaging service worker does not cache or intercept app module requests.

## Security Notes

- Firebase web config and VAPID keys are public client-side identifiers.
- Do not commit Firebase Admin credentials, service account JSON files, private keys, or `.env` files.
- Local demo auth stores users in browser storage and is not intended for production user accounts.
