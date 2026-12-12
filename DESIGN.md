---
name: Azulejo
idea: A trip sheet the colour of Valencian tile. Tile-white paper, cobalt ink, one burnt orange for the things you press, frosted glass over the City of Arts and Sciences at dusk.
fonts:
  display: Bricolage Grotesque (700, 800). SIL OFL 1.1, Google Fonts, self-hosted by next/font.
  text: Inter Tight (400, 600). SIL OFL 1.1, Google Fonts, self-hosted by next/font.
  note: font-synthesis is off. Only the four weights above are loaded, so nothing is faked; Bricolage Grotesque has no italic and is never set in one.
colours:
  paper: "#f5f2ea  page background"
  paper-deep: "#ebe5d6  tags, the selected map row"
  card: "#fffdf8  the one card surface"
  line: "#ddd6c6  hairlines and card borders"
  sea-deep: "#10305a  headings (11.8:1 on paper, 13.0:1 on card)"
  sea: "#17497f  links, quiet buttons, active nav, solid buttons (8.2:1 on paper; white on it 9.2:1)"
  ink: "#1e2b38  text on glass (12.9:1 on paper)"
  ink-soft: "#4a5866  body and captions (6.5:1 on paper, 7.2:1 on card)"
  orange: "#b3470f  labels, the hero button, numbered pins (4.9:1 on paper, 5.4:1 on card; white on it 5.5:1)"
  orange-deep: "#933a0c  hover of the hero button, warning text (6.6:1 on paper)"
  sun: "#efb944  the last fifth of the footer rule only, never text"
type:
  display: Bricolage Grotesque 800, clamp(3.25rem, 11vw, 7.5rem), line-height 0.9, tracking -0.045em
  h1: Bricolage Grotesque 700, clamp(2rem, 4.2vw, 3rem), line-height 1.05, tracking -0.035em
  h2: Bricolage Grotesque 700, 1.5rem, line-height 1.15, tracking -0.025em
  h3: Bricolage Grotesque 700, 1.125rem, line-height 1.25, tracking -0.015em
  body: Inter Tight 400, 0.9375rem, line-height 1.55
  caption: Inter Tight 400 (600 on buttons, chips and tags), 0.8125rem, line-height 1.45
  label: Inter Tight 600, 0.75rem, uppercase, tracking 0.12em
shape:
  radius: 16px for the card and glass panels; 999px for buttons, chips and tags
  card: "#fffdf8, 1px line border, no shadow"
  glass: card colour at 86%, blur 18px, saturate 1.3, 1px inner highlight, two-layer shadow
motion:
  ease: cubic-bezier(0.22, 1, 0.36, 1)
  ui: 180 ms for colour and lift; 250 ms for the day switch
  scroll: sections rise in once; nothing loops except the arrow on the hero button while hovered
  reduced: all animation and smooth scrolling off, everything visible
---

# Azulejo

The companion page for a long weekend in Valencia, 13 to 16 August 2026. It replaced a navy poster hero with striped texture, Archivo with Inter, eight loose nav pills, text down to 9px, emoji as icons and five kinds of box.

## What makes it this page

1. The City of Arts and Sciences at dusk fills the hero, with the title and both flights on frosted panels over it.
2. Cobalt for knowing, burnt orange for doing: headings and links are cobalt; the labels, the one hero button and the numbered route pins are orange.
3. Bricolage Grotesque at heavy weight for every heading, set tight, with "Boys Trip" in orange.
4. Fact rows: a small uppercase key, a value, a hairline. Flights, stays, coworking prices and local rules all read the same way.

## Rules

- Seven text styles, listed above. Nothing smaller than 12px.
- One card (`.card`). The day buttons, map panel, route maps and note lists all use it. Emphasis comes from type, a tag or a label, never a different box.
- Glass only over the hero photograph or as floating chrome: the header, the phone tab bar, the More sheet and the search palette. On glass, labels are cobalt and small text is ink, because orange and ink-soft fall under 4.5:1 in the worst case over the darkest part of the photograph.
- Buttons: orange (`.btn-primary`) once, on the hero. Cobalt solid for the main action in a card. Outline for everything else.
- The hero button's hover text ("4 days · 25 stops") is counted from `lib/itinerary.ts`.
- Navigation is defined once in `lib/nav.ts`: four groups (Plan, Base, Eat & explore, Logistics) holding the eight sections. The desktop header, the phone sheet and the palette all read it.
- Search (⌘K or Ctrl K) covers sections, days and every map pin. Choosing a pin opens it on the map; choosing a day switches the itinerary.
- Personal data is never in the source. Booking references, the hotel street address, phone, the Airbnb listing and host are written as `⟦kind⟧` in the data files and drawn by `components/Masked.tsx` as a dashed chip reading "kind hidden". The saved booking email lives in `_private/`, which is not deployed.
- Icons come from `components/Icon.tsx`: 24 grid, 1.75 stroke, round caps. No emoji as icons.

## Never

- Purple or blue gradients, glows, striped textures, a second card style, coloured left-border callout boxes.
- Text below 12px, or orange text on glass.
- Hotlinked background photographs. The hero lives in `public/img`.
- Invented numbers. Counts come from the data files.

## Credits

| What | Source | Licence |
|---|---|---|
| Hero photograph, `public/img/hero-1920.jpg` and `hero-960.jpg` | "Ciudad de las Artes y las Ciencias, Valencia, España, 2014-06-29, DD 39" by Diego Delso, Wikimedia Commons | CC BY-SA 3.0. Credited on the hero. |
| Beach, Peñíscola and map photographs | Wikimedia Commons, listed with author and licence in `scripts/beach-photos.json`. Loaded from upload.wikimedia.org, credited on each card and popup. | CC BY, CC BY-SA or public domain, per file |
| Map tiles and data | OpenStreetMap contributors, tile.openstreetmap.org | ODbL, attribution shown on each map |
| Bricolage Grotesque, Inter Tight | Google Fonts | SIL OFL 1.1 |

Notes: the maps used CARTO's Voyager tiles until 25 Nov 2026, when CARTO was found to answer every request with an "API key required" tile. The Airbnb listing photograph was removed the same day: it was hotlinked and identified the flat.
