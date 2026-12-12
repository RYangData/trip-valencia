export type Category =
  | "sight"
  | "beach"
  | "food"
  | "drink"
  | "nightlife"
  | "stay"
  | "transport"
  | "work";

export interface Spot {
  id: string;
  name: string;
  category: Category;
  area: string;
  lat: number;
  lng: number;
  blurb: string;
  maps: string;
  /** Out-of-city pins (Costa Blanca coves, Peñíscola) — excluded when framing the default city view. */
  farAway?: boolean;
  /** Key into scripts/beach-photos.json — drives the hover + popup image. */
  photoId?: string;
  /** Extra outbound link shown in the popup (e.g. the Airbnb listing). */
  link?: { label: string; href: string };
  /** Direct image URL, for pins whose photo isn't in the Wikimedia manifest. */
  image?: string;
}

export type FoodKind = "paella" | "rice" | "market" | "tapas" | "seafood" | "sweet" | "drink";

export interface FoodPlace {
  id: string;
  name: string;
  kind: FoodKind;
  eat: string; // the dish / what to order
  area: string;
  blurb: string;
  lat: number;
  lng: number;
  maps: string;
  site?: string;
}

export interface Beach {
  id: string;
  name: string;
  group: "city" | "daytrip" | "costablanca";
  distance: string;
  vibe: string;
  blurb: string;
  lat: number;
  lng: number;
  maps: string;
  /** Key into scripts/beach-photos.json — Wikimedia Commons image. */
  photoId?: string;
  /** Set when access is restricted/closed, so the card can warn instead of sell. */
  warning?: string;
}

export interface Photo {
  photo: string;
  credit: string | null;
  licence: string | null;
  source: string | null;
}

export interface DayPlan {
  id: string;
  date: string;
  label: string;
  title: string;
  summary: string;
  items: {
    time: string;
    title: string;
    detail: string;
    lat?: number;
    lng?: number;
    maps?: string;
  }[];
}
