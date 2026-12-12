# Valencia weekend trip companion

A one-page web app for a long weekend in Valencia with friends: one map with everything on it, a day switcher, beaches, food and drink, a coworking spot for the Friday, and a write-up of a day trip to Peñíscola. It is the cleanest of my trip apps and the pattern the Balkans app was cloned from.

Live: https://valencia-boys.vercel.app

## Features

- One Leaflet map with every pin (sights, stays, airport, food, beaches, beach clubs, coworking), filter chips, and a list that stays in sync with the map
- Day-by-day itinerary switcher
- Food and drink guide; city and day-trip beaches with photos credited on each card
- Peñíscola day-trip write-up
- Stays and flights with booking details masked
- Cmd/Ctrl+K command palette
- Choices remembered in localStorage

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS v4, Leaflet / react-leaflet, motion. Deployed on Vercel.

## Run it

Needs Node.js 20 or later. No environment variables or API keys are required.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # production build
```

## How it works

- **Content is data.** Places, days, food and logistics live as typed arrays in `lib/*.ts`; the pages map over them, so adding a place is a data edit, not a layout change.
- **Maps are client-only.** Leaflet is loaded through a `"use client"` dynamic import with `ssr: false`, so the static pages build without a browser. Tiles come from free, keyless providers (OpenStreetMap); there are no API keys anywhere in the app.
- **Personal details stay out of the source.** Booking references, the hotel street address and host details are written as `⟦kind⟧` placeholders and drawn by `components/Masked.tsx` as a small "hidden" chip; the booking confirmation itself is not in this repository.
- **Photos carry their credit.** `scripts/fetch-commons-photos.mjs` looked up each place on Wikimedia Commons and stored URL, author and licence in `scripts/beach-photos.json`; the cards and map popups print that credit.
- `scripts/build-booking-proof.mjs` turns a booking-confirmation email into a sanitised snapshot (strips the PIN, live links and tracking pixels). The snapshot itself is not in this repository.

## How it was built

Built with coding agents from `BRIEF.md` (what to build, reusing an earlier trip app's map and itinerary patterns) and `DESIGN.md` (the design system). Both are kept here.

- `BRIEF.md`: the original build brief (booking references and the hotel street address replaced with placeholders)
- `DESIGN.md`: the design spec, including how masked values are drawn

## Known limits

- No automated tests. `npm run build` passes; `npm run lint` reports one React-hooks error and two warnings (see the staging report).
- Content is specific to one weekend in August 2026.

## Credits and licence

Code: MIT, see `LICENSE`. Photographs, fonts and map data belong to their authors; see `CREDITS.md`.
