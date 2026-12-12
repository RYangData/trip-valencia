import type { Category } from "@/lib/types";

/** One icon style: 24 grid, 1.75 stroke, round caps. Inner SVG markup per name. */
const paths = {
  map: '<path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  bed: '<path d="M3 7v11M3 14h18M21 18v-5a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="10.5" r="1.5"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 18.5h18"/>',
  food: '<path d="M7 3v18M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M17 3c-2 2-2.5 5-2.5 8.5H17V21"/>',
  drink: '<path d="M5 4h14l-7 8zM12 12v8M8 20h8"/>',
  beach: '<path d="M3 8q3-3 6 0t6 0 6 0M3 13q3-3 6 0t6 0 6 0M3 18q3-3 6 0t6 0 6 0"/>',
  sight: '<path d="M4 20h16M6 20V10M10 20V10M14 20V10M18 20V10M3 10h18L12 4z"/>',
  nightlife: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  transport: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
} as const;

export type IconName = keyof typeof paths;

export const categoryIcon: Record<Category, IconName> = {
  sight: "sight",
  beach: "beach",
  food: "food",
  drink: "drink",
  nightlife: "nightlife",
  stay: "bed",
  transport: "transport",
  work: "laptop",
};

const attrs =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

/** Raw markup, for Leaflet divIcons which take an HTML string. */
export const iconSvg = (name: IconName) => `<svg ${attrs}>${paths[name]}</svg>`;

export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
