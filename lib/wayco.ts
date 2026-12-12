import { gmaps } from "./food";

export interface WaycoSite {
  id: string;
  name: string;
  address: string;
  area: string;
  lat: number;
  lng: number;
  /** Walking distance/time from the Vincci Lys. */
  fromHotel: string;
  hours: string;
  /** Full-day pass, excluding IVA. */
  dayPass: string;
  /** 10-day book, excluding IVA. */
  bono?: string;
  halfDay: string[];
  extras?: string;
  maps: string;
  page: string;
  /** Direct Nexudus buy link, where we have one. */
  buy?: string;
  pick?: string;
}

/**
 * Wayco's four Valencia coworkings, with the AUGUST day-pass rates from
 * wayco.es/coworking-valencia-precios (August hours are shortened to 8–18h).
 * All prices exclude IVA (21%) unless stated.
 * Distances are walking estimates from the Thursday hotel.
 */
export const waycoSites: WaycoSite[] = [
  {
    id: "pizarro",
    name: "Wayco Pizarro",
    address: "Carrer de Pizarro 13, 46004",
    area: "Ensanche / city centre",
    lat: 39.4677,
    lng: -0.3723,
    fromHotel: "~550 m · 7 min walk",
    hours: "Aug: 08:00–18:00",
    dayPass: "€40 + IVA (≈€48.40)",
    bono: "10 days €350 + IVA (€35/day)",
    halfDay: ["Afternoon 12:00–18:00 — €28 + IVA"],
    extras: "The premium site and the closest to the hotel. No morning-only pass.",
    maps: gmaps("Wayco Pizarro Carrer de Pizarro 13 Valencia"),
    page: "https://wayco.es/coworking-en-valencia/pizarro/",
    buy: "https://waycopizarro.nexudus.site/waycopizarro/product/edit?product_id=1415382798",
    pick: "Booked — buy the day pass here",
  },
  {
    id: "abastos",
    name: "Wayco Abastos",
    address: "Carrer de l'Historiador Diago 3, 46007",
    area: "Arrancapins / Abastos",
    lat: 39.4674,
    lng: -0.3837,
    fromHotel: "~900 m · 11 min walk",
    hours: "Aug: 08:00–18:00",
    dayPass: "€25 + IVA (≈€30.25)",
    bono: "10 days €210 + IVA (€21/day)",
    halfDay: [
      "Morning 08:00–14:00 — €19 + IVA",
      "Afternoon 12:00–18:00 — €14 + IVA",
    ],
    extras: "Cheapest day pass of the four. Café pass €10.50.",
    maps: gmaps("Wayco Abastos Historiador Diago 3 Valencia"),
    page: "https://wayco.es/coworking-en-valencia/abastos/",
  },
  {
    id: "ruzafa",
    name: "Wayco Ruzafa",
    address: "Carrer de l'Almirall Cadarso 26, 46005",
    area: "Ruzafa / Gran Via",
    lat: 39.4645,
    lng: -0.3675,
    fromHotel: "~1.25 km · 15 min walk",
    hours: "Aug: 09:00–18:00",
    dayPass: "€30 + IVA (≈€36.30)",
    bono: "10 days €240 + IVA (€24/day)",
    halfDay: [
      "Morning 09:00–15:00 — €21 + IVA",
      "Afternoon 12:00–18:00 — €18 + IVA",
    ],
    extras: "In the Ruzafa bar district — walk straight out into Friday dinner.",
    maps: gmaps("Wayco Ruzafa Almirante Cadarso 26 Valencia"),
    page: "https://wayco.es/coworking-en-valencia/ruzafa/",
  },
  {
    id: "cabanyal",
    name: "Wayco Cabanyal",
    address: "Carrer de Marià Cuber 17, 46011",
    area: "El Cabanyal, by the beach",
    lat: 39.4641,
    lng: -0.3345,
    fromHotel: "~4.7 km · 20 min tram or taxi",
    hours: "Aug: 08:00–18:00",
    dayPass: "€30 + IVA (≈€36.30)",
    bono: "10 days €240 + IVA (€24/day)",
    halfDay: [
      "Morning 08:00–14:00 — €21 + IVA",
      "Afternoon 12:00–18:00 — €18 + IVA",
    ],
    extras: "Two blocks from the beach — laptop until 18:00, then straight in the sea.",
    maps: gmaps("Wayco Cabanyal Mariano Cuber 17 Valencia"),
    page: "https://wayco.es/coworking-en-valencia/cabanyal/",
  },
];

export const waycoNotes = [
  "Prices exclude IVA (21%) — the ≈ figures are what you'll actually pay.",
  "August hours are cut to 08:00–18:00 (Ruzafa opens 09:00). Rest of the year it's 08:00–20:00.",
  "Day passes expire 7 days after purchase; the 10-day books last 3 months.",
  "Wayco also does a free trial day — worth asking, but don't count on it in August.",
];
