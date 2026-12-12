import type { Photo } from "./types";
import raw from "../scripts/beach-photos.json";

const map = raw as Record<string, Photo | null>;

/** Wikimedia Commons image for a photoId, or null if we never found one. */
export const photo = (id?: string): Photo | null =>
  (id ? map[id] : null) ?? null;
