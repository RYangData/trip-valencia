# Valencia Boys Trip — build brief

Build a **Valencia weekend boys-trip companion web app**, modelled on the existing Paris app at `../paris-app` (Next.js App Router + React + TypeScript + Tailwind, deployed to Vercel). Deploy to a BRAND-NEW Vercel project/link. Do NOT touch the Paris or London apps.

## Where to build
`../valencia-app` (already created, empty).

## Stack (mirror Paris — read it READ-ONLY for patterns, copy code into this new project)
- Next.js (App Router) + TS + Tailwind, `"next": "latest"`.
- Scaffold: `npx create-next-app@latest valencia-tmp --typescript --tailwind --app --no-src-dir --import-alias "@/*" --turbopack --eslint --use-npm` in `..`, then move contents into `../valencia-app` (create-next-app refuses a non-empty dir — temp-dir + move dance).
- **Reuse the Paris MAP system**: client-only Leaflet + CARTO Voyager tiles via a `"use client"` dynamic import with `ssr:false`. Copy the MapExplorer / LeafletMap pattern (category + filter chips, synced list beside the map, click pin↔card, "Open in Google Maps" links). Include EVERYTHING on ONE map: sights, accommodation, the airport, food/drink spots, beaches, and the beach club.
- **Reuse the Paris ITINERARY system** (day switcher + per-day mini-map with numbered stops). Copy `components/Itinerary.tsx` + `lib/itinerary.ts` shape.
- Motion (framer) for tasteful reveals is fine (Paris uses `motion`).

## Aesthetic — DIFFERENT from Paris & minimal text
- Paris is romantic pastel-pink with lots of cutesy copy. This is a **lads' weekend**: bold, sporty, sunny Valencia palette — think Mediterranean blue + valencian orange + warm sand/white, maybe a punchy accent. Clean sans, confident. Looks sharp, not cute.
- **Minimise non-itinerary prose.** Keep blurbs short and factual (a line or two max). No romantic/flowery copy. No "for my darling" anything. Just useful info, tightly written.

## Trip facts (build the itinerary from this)
- Crew: Richard, Richie, Andy (3 lads). "You guys work Friday, Andy explores."
- **Flights (assume all same):** Out **Thu 13 Aug, LGW→VLC 19:40–23:00** (Vueling VY8945, ref ⟦booking ref⟧). Return **Sun 16 Aug, VLC→LGW 22:35–00:05+1** (easyJet U28000, ref ⟦booking ref⟧). Both direct, hand luggage only.
- **Accommodation Thu→Fri:** Vincci Lys, ⟦street address⟧, Ciutat Vella (Old Town), Valencia. Check-in Thu 13 Aug 15:00, check-out Fri 14 Aug 12:00. ~39.4699, -0.3763.
- **Fri→Sun:** an Airbnb near the **Central Market (Mercat Central)** — put a pin approx at the Central Market (39.4739, -0.3797) labelled "Airbnb (near Central Market)".
- **Friday work-from-home spot:** Wayco coworking (~39.4644, -0.3675).
- **Airport:** Valencia Airport / Manises (VLC), ~39.4893, -0.4816.

### Rough itinerary (tighten into day cards; keep text lean)
- **Thu 13:** land ~23:00, taxi/metro to Vincci Lys (Old Town), late easy dinner/drinks around **Ruzafa** or **Old Town**.
- **Fri 14:** the working lads at Wayco / Airbnb; Andy explores the city (Old Town, Central Market, City of Arts & Sciences, Turia Gardens). Check into the Central-Market Airbnb. Dinner in **Ruzafa**, then drinks — possibly **Marina Beach Club** / **Akuarela** / the beach.
- **Sat 15:** pick up hire car AM (note: IDP caveat — Andy sorting an International Driving Permit; if no car, Uber to beaches instead). Drive south to **El Saler beach**, lunch in **El Palmar / Albufera** (paella country), maybe a boat trip on the Albufera lagoon, maybe **Cullera**. Back to Airbnb evening → dinner + night out.
- **Sun 16:** sleep in, lunch, keep flexible. Maybe **Port Saplaya** ("little Venice") or a quieter beach + lunch, then return the hire car and head to VLC airport for the 22:35 flight.

## Map pins to include (verify/approx coords; label clearly; category-tag them)
- **Accommodation:** Vincci Lys (Old Town); Airbnb near Central Market.
- **Transport:** Valencia Airport (VLC); hire-car pickup (city centre — approx, note "confirm location").
- **Sights:** City of Arts & Sciences, Mercat Central, Valencia Cathedral / El Miguelete, La Lonja de la Seda, Plaza de la Virgen, Turia Gardens (Jardí del Túria), Oceanogràfic.
- **Beaches (city strip, N→S):** Playa de la Patacona (quieter/trendier, boozy day), Playa de la Malvarrosa (main strip, paella restos on promenade), Playa de las Arenas, Playa del Cabanyal (old fishing quarter). **Day-trip beaches:** El Saler (pine forest, Albufera park), La Devesa (secluded), El Perellonet/Perelló (quiet local), Cullera, Port Saplaya.
- **Beach club / nightlife:** Marina Beach Club, Akuarela Playa (Akuarela), plus Ruzafa (Russafa) nightlife area.
- **Albufera:** El Palmar (paella + boat trips), Albufera lagoon viewpoint/mirador.

## FOOD & DRINK — research this properly, own section + on the map
Research the top things to EAT in Valencia and WHERE to eat them, plus DRINKS incl. local Valencian specialities. Give it its own section (like the Paris food guide — cards, category/meal filter is nice but optional) AND put every food/drink spot on the shared map.
Must cover at minimum:
- **Paella Valenciana** (the real one — rabbit/chicken/beans, cooked over wood) — best in **El Palmar / Albufera**; name specific well-known spots (e.g. classic barracas). Note "authentic paella is a lunch dish, cooked to order."
- **Arròs a banda / arròs del senyoret / fideuà** (seafood rice/noodle variants).
- **Central Market (Mercat Central)** for produce/jamón/snacking.
- Tapas & the **Ruzafa (Russafa)** food scene; **El Cabanyal** seafood near the beach.
- **Horchata (orxata) + fartons** — the iconic Valencian drink; name **Horchatería Santa Catalina** (Old Town) and/or **Daniel** (Alboraya, the horchata heartland).
- **Agua de Valencia** — the local cava+orange+gin/vodka cocktail; name a well-known spot to try it (e.g. Café de las Horas in the Old Town).
- **Cerveza / vermut**, local craft, and a couple of solid Ruzafa bars.
Keep each entry to a short factual blurb + area + Google Maps link. Real, verifiable places — no invented names. Where unsure, use a Google Maps SEARCH link (`https://www.google.com/maps/search/?api=1&query=...`) so it always resolves.

## Sections (keep it tight)
1. Hero (trip title "Valencia — Boys Trip", dates 13–16 Aug 2026, the 3 lads, flights at a glance). Minimal copy.
2. The map (everything on it, with category filter incl. Beaches, Food & drink, Sights, Nightlife, Stay, Transport).
3. Day-by-day itinerary (Thu–Sun) with per-day mini-maps.
4. Food & drink guide (researched).
5. Beaches guide (the city strip + day-trip beaches, N→S, with the notes above).
6. Essentials / logistics: flights both ways, airport→city (metro line 3/5 ~€4.90, or taxi ~€20-25), the **hire car + IDP caveat** (UK licence + International Driving Permit needed for Spain; if not sorted, Uber/taxi to beaches), Agua de Valencia warning (it's strong!), siesta hours, tipping. Keep terse and factual.

## Deploy (fresh, separate Vercel project)
- From `../valencia-app`: `npm run build` must pass (no type errors), then `npx vercel deploy --prod --yes`. First deploy links a NEW project — name it `valencia-boys` or similar, NOT paris-boo/london. Vercel already logged in as ryangdata.
- Capture the deploy URL; if hashed, that's fine. Verify `curl -s -o /dev/null -w "%{http_code}" <url>` returns 200.
- Use the Playwright MCP browser (or `cmux browser`) to open the deployed site + screenshot: confirm the map renders with pins, the itinerary day-switcher works, and food/drink + beaches sections render. Fix + redeploy if anything's off. For any Google Maps route/embed, anchor waypoints with ", Valencia, Spain" so it doesn't world-zoom.

## Report back
New project dir, new Vercel project name + live URL (confirmed 200), what you seeded (esp. the food/drink research), aesthetic direction, and the one-line pattern to add more spots later. Be honest about anything unverified. Do NOT modify the Paris or London apps.
