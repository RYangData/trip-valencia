import type { Spot, Category } from "./types";
import { food, gmaps } from "./food";
import { beaches } from "./beaches";
import { waycoSites } from "./wayco";
import { peniStops } from "./peniscola";

export const categoryLabels: Record<Category, string> = {
  sight: "Sights",
  beach: "Beaches",
  food: "Food",
  drink: "Drink",
  nightlife: "Nightlife",
  stay: "Stay",
  transport: "Transport",
  work: "Work",
};

/** Sights, stay, transport, nightlife — hand-placed. */
const base: Spot[] = [
  // ── Stay ──
  {
    id: "vinccilys",
    name: "Vincci Lys",
    category: "stay",
    area: "Ciutat Vella",
    lat: 39.4699,
    lng: -0.3763,
    blurb:
      "Thu night, all three of you — Vincci Room with extra bed. In from 15:00 Thu, out by 12:00 Fri. Paid in full. ⟦booking ref⟧. Tel: ⟦phone⟧.",
    maps: gmaps("Vincci Lys Hotel Valencia"),
  },
  {
    id: "airbnb",
    name: "Airbnb — near Central Market",
    category: "stay",
    area: "Ciutat Vella",
    lat: 39.4739,
    lng: -0.3797,
    blurb:
      "Fri→Sun. 2 bedrooms, 3 beds, terrace with a hammock. Self check-in via lockbox. Check-out BEFORE 11:00. Pin is the Central Market; exact address comes with the booking.",
    maps: gmaps("Mercat Central Valencia"),
  },

  // ── Transport ──
  {
    id: "vlc",
    name: "Valencia Airport (VLC)",
    category: "transport",
    area: "Manises",
    lat: 39.4893,
    lng: -0.4816,
    blurb: "Metro line 3/5 to centre ~25 min, €4.90. Taxi ~€20–25.",
    maps: gmaps("Valencia Airport VLC Manises"),
  },
  {
    id: "hirecar",
    name: "Hire car pickup (confirm location)",
    category: "transport",
    area: "City centre / Estació del Nord",
    lat: 39.4658,
    lng: -0.3773,
    blurb:
      "Most city desks cluster around Estació del Nord. CONFIRM the actual branch on the booking.",
    maps: gmaps("car hire Estació del Nord Valencia"),
  },

  // ── Sights ──
  {
    id: "cac",
    name: "City of Arts & Sciences",
    category: "sight",
    area: "Turia riverbed, south",
    lat: 39.4545,
    lng: -0.3514,
    blurb: "Calatrava's white sci-fi complex. Best light late afternoon.",
    maps: gmaps("Ciudad de las Artes y las Ciencias Valencia"),
  },
  {
    id: "oceanografic",
    name: "Oceanogràfic",
    category: "sight",
    area: "City of Arts & Sciences",
    lat: 39.4526,
    lng: -0.3484,
    blurb: "Europe's largest aquarium. Book online, allow 3 hours.",
    maps: gmaps("Oceanogràfic Valencia"),
  },
  {
    id: "cathedral",
    name: "Valencia Cathedral & El Miguelete",
    category: "sight",
    area: "Ciutat Vella",
    lat: 39.4757,
    lng: -0.3752,
    blurb: "Holy Grail chapel inside; 207 steps up the bell tower for the view.",
    maps: gmaps("Catedral de Valencia El Miguelete"),
  },
  {
    id: "lonja",
    name: "La Lonja de la Seda",
    category: "sight",
    area: "Ciutat Vella",
    lat: 39.4744,
    lng: -0.3792,
    blurb: "UNESCO silk exchange — twisted stone columns like a stone forest. €2.",
    maps: gmaps("La Lonja de la Seda Valencia"),
  },
  {
    id: "virgen",
    name: "Plaza de la Virgen",
    category: "sight",
    area: "Ciutat Vella",
    lat: 39.4765,
    lng: -0.3757,
    blurb: "The old-town square. Fountain, terraces, start of any wander.",
    maps: gmaps("Plaza de la Virgen Valencia"),
  },
  {
    id: "mercat-sight",
    name: "Mercat Central",
    category: "sight",
    area: "Ciutat Vella",
    lat: 39.4739,
    lng: -0.3797,
    blurb: "Modernista market hall. Mornings only — shut Sundays.",
    maps: gmaps("Mercat Central Valencia"),
  },
  {
    id: "turia",
    name: "Turia Gardens (Jardí del Túria)",
    category: "sight",
    area: "Old riverbed",
    lat: 39.4795,
    lng: -0.3675,
    blurb: "9 km park in a drained river. Rent bikes and ride it end to end.",
    maps: gmaps("Jardín del Turia Valencia"),
  },
  {
    id: "carmen",
    name: "El Carmen (Barri del Carme)",
    category: "sight",
    area: "Ciutat Vella",
    lat: 39.4787,
    lng: -0.3808,
    blurb: "Street art, medieval gates, the old-town bar streets.",
    maps: gmaps("Barrio del Carmen Valencia"),
  },
  {
    id: "mirador-albufera",
    name: "Albufera mirador (Gola de Pujol)",
    category: "sight",
    area: "Albufera Natural Park",
    lat: 39.3486,
    lng: -0.3392,
    blurb: "Lagoon viewpoint and boat jetty. Sunset here is the classic.",
    maps: gmaps("Mirador de la Albufera Gola de Pujol Valencia"),
    photoId: "albufera",
  },
  {
    id: "elpalmar",
    name: "El Palmar village",
    category: "sight",
    area: "Albufera Natural Park",
    lat: 39.3253,
    lng: -0.3335,
    blurb: "Paella village on the lagoon. Lunch + boat trips from the jetty.",
    maps: gmaps("El Palmar Valencia"),
    photoId: "elpalmar",
  },

  // ── Nightlife ──
  {
    id: "marinabeachclub",
    name: "Marina Beach Club",
    category: "nightlife",
    area: "Marina / Las Arenas",
    lat: 39.4611,
    lng: -0.3252,
    blurb: "Big pool-and-DJ beach club on the marina. Dress up, expect a queue.",
    maps: gmaps("Marina Beach Club Valencia"),
  },
  {
    id: "akuarela",
    name: "Akuarela Playa",
    category: "nightlife",
    area: "Malvarrosa",
    lat: 39.4783,
    lng: -0.3287,
    blurb: "Long-running open-air club near the beach. Late, loud, cheaper.",
    maps: gmaps("Akuarela Playa Valencia"),
  },
  {
    id: "ruzafa",
    name: "Ruzafa (Russafa) nightlife",
    category: "nightlife",
    area: "Ruzafa",
    lat: 39.4617,
    lng: -0.3742,
    blurb: "The bar district. Calle Cádiz / Sueca / Literato Azorín — just walk it.",
    maps: gmaps("Russafa nightlife Calle Cádiz Valencia"),
  },
];

const foodSpots: Spot[] = food.map((f) => ({
  id: `f-${f.id}`,
  name: f.name,
  category: f.kind === "drink" ? "drink" : "food",
  area: f.area,
  lat: f.lat,
  lng: f.lng,
  blurb: `${f.eat} — ${f.blurb}`,
  maps: f.maps,
}));

const beachSpots: Spot[] = beaches.map((b) => ({
  id: `b-${b.id}`,
  name: b.name,
  category: "beach",
  area: b.distance,
  lat: b.lat,
  lng: b.lng,
  blurb: `${b.vibe} — ${b.blurb}`,
  maps: b.maps,
  farAway: b.group === "costablanca",
  photoId: b.photoId,
}));

const waycoSpots: Spot[] = waycoSites.map((w) => ({
  id: `w-${w.id}`,
  name: w.name,
  category: "work",
  area: w.fromHotel,
  lat: w.lat,
  lng: w.lng,
  blurb: `Day pass ${w.dayPass} · ${w.hours}. ${w.address}.`,
  maps: w.maps,
  link: w.buy
    ? { label: "Buy day pass ↗", href: w.buy }
    : { label: "Wayco site ↗", href: w.page },
}));

/**
 * Peñíscola — the day trip we did. ~140 km north, so farAway keeps it out of
 * the default city framing.
 */
const peniSpots: Spot[] = peniStops.map((p) => ({
  id: `p-${p.id}`,
  name: p.name,
  category: p.kind === "nature" ? "sight" : p.kind,
  area: `Peñíscola · ${
    p.kind === "beach" ? "beach" : p.kind === "food" ? "eat" : p.kind === "nature" ? "Serra d'Irta" : "old town"
  }`,
  lat: p.lat,
  lng: p.lng,
  blurb: p.blurb,
  maps: p.maps,
  photoId: p.photoId,
  farAway: true,
}));

/** Everything, on one map. */
export const spots: Spot[] = [
  ...base,
  ...foodSpots,
  ...beachSpots,
  ...waycoSpots,
  ...peniSpots,
];
