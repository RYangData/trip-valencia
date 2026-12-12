import type { FoodPlace, FoodKind } from "./types";

/**
 * Google Maps search link. Anchors the query to a region so it never world-zooms,
 * but respects places that already name their own — the Costa Blanca coves are in
 * Alicante province, so appending "Valencia" would point at the wrong region.
 */
export const gmaps = (q: string) => {
  const named = /valencia|valència|alicante|alacant|spain|españa/i.test(q);
  const query = named
    ? /spain|españa/i.test(q)
      ? q
      : `${q}, Spain`
    : `${q}, Valencia, Spain`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    query
  )}`;
};

export const kindLabels: Record<FoodKind, string> = {
  paella: "Paella",
  rice: "Rice & fideuà",
  market: "Market",
  tapas: "Tapas",
  seafood: "Seafood",
  sweet: "Horchata & sweet",
  drink: "Drinks",
};

/**
 * Valencia food & drink, researched. Every entry is a real, well-known place;
 * all links are Google Maps SEARCH links so they always resolve.
 * Coordinates are accurate to street level unless the blurb says otherwise.
 */
export const food: FoodPlace[] = [
  // ── Paella country: El Palmar / Albufera ──
  {
    id: "maribel",
    name: "Arrocería Maribel",
    kind: "paella",
    eat: "Paella valenciana (wood fire)",
    area: "El Palmar · Albufera",
    blurb:
      "Michelin Bib Gourmand in the paella heartland. Rabbit, chicken, garrofó beans, over wood. Book ahead for lunch.",
    lat: 39.3247,
    lng: -0.3339,
    maps: gmaps("Arrocería Maribel El Palmar Valencia"),
  },
  {
    id: "elrek",
    name: "Arrocería El Rek",
    kind: "paella",
    eat: "Paella valenciana · all-i-pebre",
    area: "El Palmar · Albufera",
    blurb:
      "Big, busy village arrocería 18 km south of the city. Do the paella, then the eel all-i-pebre if you're brave.",
    lat: 39.3268,
    lng: -0.332,
    maps: gmaps("Arroceria El Rek El Palmar Valencia"),
    site: "https://www.arroceriaelrek.com/",
  },
  // ── El Saler / Pinedo — Sunday's closer paella, no long drive ──
  {
    id: "mirador-pinedo",
    name: "El Mirador de Pinedo",
    kind: "paella",
    eat: "Paella valenciana · arròs del senyoret",
    area: "Pinedo · 10 min N of El Saler",
    blurb:
      "Family-run arrocería on the Pinedo beach road, between the city and El Saler. Easiest proper paella that isn't a 40-min drive.",
    lat: 39.4244,
    lng: -0.3372,
    maps: gmaps("El Mirador de Pinedo Valencia"),
  },
  {
    id: "dehesa-saler",
    name: "La Dehesa (El Saler)",
    kind: "paella",
    eat: "Paella · arròs al forn",
    area: "El Saler beach",
    blurb:
      "Big terrace looking over El Saler sand, inside the pine belt. Order the rice when you book the table — they cook to order.",
    lat: 39.3798,
    lng: -0.3239,
    maps: gmaps("La Dehesa del Saler restaurante El Saler Valencia"),
  },
  {
    id: "nouraco",
    name: "Nou Racó",
    kind: "paella",
    eat: "Paella + Albufera boat trip",
    area: "El Palmar · Albufera",
    blurb:
      "Barraca-style restaurant right on the lagoon; runs its own boat trips. Easiest paella-plus-boat combo in one stop.",
    lat: 39.3403,
    lng: -0.3364,
    maps: gmaps("Nou Racó El Palmar Albufera Valencia"),
  },

  // ── Dénia & Xàbia — Saturday's coast day ──
  {
    id: "mena",
    name: "Restaurante Mena",
    kind: "rice",
    eat: "Paella with a sea view · gamba roja",
    area: "Les Rotes, Dénia",
    blurb:
      "70+ years on the Les Rotes cliffs. The pick for rice with a Mediterranean view — book a window table for Saturday lunch.",
    lat: 38.8245,
    lng: 0.1568,
    maps: gmaps("Restaurante Mena Les Rotes Dénia Alicante"),
  },
  {
    id: "canano",
    name: "Ca Nano",
    kind: "rice",
    eat: "Rice dishes · fresh fish",
    area: "Les Rotes, Dénia",
    blurb:
      "At the far end of Les Rotes, right by the water. Wide range of arroces; the calmer alternative to Mena.",
    lat: 38.8231,
    lng: 0.1591,
    maps: gmaps("Ca Nano Dénia Alicante"),
  },
  {
    id: "elport",
    name: "Restaurante El Port",
    kind: "rice",
    eat: "Arròs a banda · fideuà · seafood paella",
    area: "Dénia port",
    blurb:
      "Traditional place on the Dénia port strip. Locals send you here for seafood paella, arròs a banda and fideuà.",
    lat: 38.8448,
    lng: 0.1096,
    maps: gmaps("Restaurante El Port Dénia Alicante"),
  },
  {
    id: "perlajavea",
    name: "La Perla de Jávea",
    kind: "seafood",
    eat: "Seafood · rice · beachfront",
    area: "Platja de l'Arenal, Xàbia",
    blurb:
      "On the Arenal promenade, Michelin-listed for fresh seafood and garden produce. Handy if you're beaching at l'Arenal.",
    lat: 38.7714,
    lng: 0.1925,
    maps: gmaps("La Perla de Jávea Xàbia Alicante"),
  },

  // ── Beachfront classics ──
  {
    id: "casacarmela",
    name: "Casa Carmela",
    kind: "paella",
    eat: "Wood-fired paella · arròs del senyoret",
    area: "Malvarrosa beach",
    blurb:
      "Since 1922, still cooking every rice over orange-wood fire. The city's benchmark for paella without leaving town.",
    lat: 39.4802,
    lng: -0.3273,
    maps: gmaps("Casa Carmela Restaurante Malvarrosa Valencia"),
    site: "https://www.casa-carmela.com/",
  },
  {
    id: "lapepica",
    name: "La Pepica",
    kind: "seafood",
    eat: "Arròs a banda · seafood paella",
    area: "Malvarrosa / Cabanyal promenade",
    blurb:
      "Hemingway-era institution on the promenade. Dark wood, signed photos, big seafood rices. Touristy but the real thing.",
    lat: 39.4718,
    lng: -0.3266,
    maps: gmaps("La Pepica Restaurante Valencia"),
  },
  {
    id: "casamontana",
    name: "Bodega Casa Montaña",
    kind: "tapas",
    eat: "Vermut from the barrel · anchovies",
    area: "El Cabanyal",
    blurb:
      "1836 bodega in the old fishing quarter. Vermouth straight from the cask, legendary boquerones, huge wine list.",
    lat: 39.4629,
    lng: -0.335,
    maps: gmaps("Bodega Casa Montaña Valencia"),
  },

  // ── City rice houses ──
  {
    id: "lariua",
    name: "La Riuà",
    kind: "rice",
    eat: "Fideuà · arròs del senyoret",
    area: "Old Town",
    blurb:
      "Tiled, old-school Valencian dining room minutes from the Cathedral. The go-to for fideuà (noodles, not rice).",
    lat: 39.4744,
    lng: -0.373,
    maps: gmaps("Restaurante La Riuà Valencia"),
  },
  {
    id: "navarro",
    name: "Restaurante Navarro",
    kind: "rice",
    eat: "Arròs a banda · paella de verduras",
    area: "Old Town",
    blurb:
      "Family rice house running since 1960. A different rice on the board every day of the week.",
    lat: 39.4693,
    lng: -0.3757,
    maps: gmaps("Restaurante Navarro Valencia Arzobispo Mayoral"),
  },

  // ── Markets ──
  {
    id: "mercatcentral",
    name: "Mercat Central",
    kind: "market",
    eat: "Jamón, clotxinas, produce",
    area: "Ciutat Vella",
    blurb:
      "One of Europe's biggest fresh markets, in a modernista hall. Graze the stalls; closes early afternoon, shut Sundays.",
    lat: 39.4739,
    lng: -0.3797,
    maps: gmaps("Mercat Central Valencia"),
  },
  {
    id: "centralbar",
    name: "Central Bar (Ricard Camarena)",
    kind: "tapas",
    eat: "Bocadillos at the counter",
    area: "Inside Mercat Central",
    blurb:
      "Michelin-starred chef's market counter. Best sandwich in the city for about a tenner. Stools only, no bookings.",
    lat: 39.4739,
    lng: -0.3795,
    maps: gmaps("Central Bar Ricard Camarena Mercat Central Valencia"),
  },
  {
    id: "mercadocolon",
    name: "Mercado de Colón",
    kind: "market",
    eat: "Horchata, vermut, terraces",
    area: "Eixample",
    blurb:
      "Restored 1916 iron-and-glass market, now all bars and terraces. Daniel's horchata counter is downstairs.",
    lat: 39.469,
    lng: -0.369,
    maps: gmaps("Mercado de Colón Valencia"),
  },
  {
    id: "mercatrussafa",
    name: "Mercat de Russafa",
    kind: "market",
    eat: "Morning market + bar crawl start",
    area: "Ruzafa",
    blurb:
      "Neighbourhood market at the heart of Ruzafa. The streets radiating off it are the tapas run.",
    lat: 39.462,
    lng: -0.376,
    maps: gmaps("Mercat de Russafa Valencia"),
  },

  // ── Ruzafa eating & drinking ──
  {
    id: "canalla",
    name: "Canalla Bistro",
    kind: "tapas",
    eat: "Small plates, loud room",
    area: "Ruzafa",
    blurb:
      "Ricard Camarena's casual place. Punchy global small plates, good wine, easy for three. Book it.",
    lat: 39.461,
    lng: -0.3735,
    maps: gmaps("Canalla Bistro Valencia"),
  },
  {
    id: "olhops",
    name: "Olhöps Craft Beer House",
    kind: "drink",
    eat: "10 rotating taps",
    area: "Ruzafa",
    blurb:
      "Valencia's pioneering craft beer bar. Ten taps of Valencian and Spanish beer, decent bar snacks.",
    lat: 39.4614,
    lng: -0.3743,
    maps: gmaps("Olhöps Craft Beer House Valencia"),
  },
  {
    id: "ubik",
    name: "Ubik Café",
    kind: "drink",
    eat: "Beer, wine, cheese boards",
    area: "Ruzafa",
    blurb:
      "Bookshop-bar and Ruzafa landmark. Cheap boards, cold beer, spills onto the street. Good first stop.",
    lat: 39.4605,
    lng: -0.3729,
    maps: gmaps("Ubik Café Valencia"),
  },

  // ── Horchata ──
  {
    id: "santacatalina",
    name: "Horchatería Santa Catalina",
    kind: "sweet",
    eat: "Horchata + fartons",
    area: "Old Town",
    blurb:
      "Tiled 19th-century horchatería by the church tower. The classic city-centre orxata and fartons stop.",
    lat: 39.4746,
    lng: -0.3766,
    maps: gmaps("Horchatería Santa Catalina Valencia"),
  },
  {
    id: "daniel",
    name: "Horchatería Daniel",
    kind: "sweet",
    eat: "Thick horchata + fartons",
    area: "Alboraya (chufa country)",
    blurb:
      "The Alboraya original, in the tiger-nut fields the drink comes from. Thicker and creamier than anywhere in town. (Coords approximate.)",
    lat: 39.4966,
    lng: -0.3419,
    maps: gmaps("Horchatería Daniel Alboraya Valencia"),
  },

  // ── Agua de Valencia & bars ──
  {
    id: "cafehoras",
    name: "Café de las Horas",
    kind: "drink",
    eat: "Agua de Valencia (by the jug)",
    area: "Old Town",
    blurb:
      "Baroque, candlelit, gloriously over the top — and the standard spot for agua de Valencia. A jug is plenty for two.",
    lat: 39.4765,
    lng: -0.3742,
    maps: gmaps("Café de las Horas Valencia"),
  },
  {
    id: "santjaume",
    name: "Café Sant Jaume",
    kind: "drink",
    eat: "Agua de Valencia · terrace",
    area: "Carrer dels Cavallers, El Carmen",
    blurb:
      "Old pharmacy turned bar on El Carmen's main drag. Street tables, agua de Valencia, good crawl anchor.",
    lat: 39.4757,
    lng: -0.38,
    maps: gmaps("Café Sant Jaume Valencia Caballeros"),
  },
];

export const foodByKind = (k: FoodKind | "all") =>
  k === "all" ? food : food.filter((f) => f.kind === k);

/** Short, factual notes for the food section header. */
export const foodNotes: { t: string; d: string }[] = [
  {
    t: "Paella is lunch",
    d: "Real paella valenciana is cooked to order over wood and eaten at midday. Rabbit, chicken, beans — no chorizo, ever.",
  },
  {
    t: "Know your rice",
    d: "Arròs a banda = rice cooked in fish stock. Arròs del senyoret = seafood, all peeled. Fideuà = same idea with short noodles.",
  },
  {
    t: "Horchata + fartons",
    d: "Cold tiger-nut milk with sugar-glazed finger buns for dipping. Non-alcoholic, absurdly good at 40 °C.",
  },
  {
    t: "Agua de Valencia",
    d: "Cava, fresh orange juice, gin and vodka. Tastes like juice, is not juice. One jug between three.",
  },
];
