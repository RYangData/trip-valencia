import type { Photo } from "@/lib/types";

/** Attribution line for a Wikimedia Commons photograph. */
export function PhotoCredit({ pic }: { pic: Photo | null }) {
  if (!pic?.credit) return null;
  return (
    <p className="t-caption mt-3">
      Photo: {pic.credit}
      {pic.licence ? ` · ${pic.licence}` : ""} · Wikimedia
    </p>
  );
}
