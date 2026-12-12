/** The page's sections, grouped. Nav, bottom sheet and the palette all read this. */
export const navGroups = [
  {
    label: "Plan",
    links: [
      { id: "map", label: "Map" },
      { id: "itinerary", label: "Itinerary" },
    ],
  },
  {
    label: "Base",
    links: [
      { id: "stay", label: "Stay" },
      { id: "work", label: "Wayco" },
    ],
  },
  {
    label: "Eat & explore",
    links: [
      { id: "food", label: "Food & drink" },
      { id: "beaches", label: "Beaches" },
      { id: "peniscola", label: "Peñíscola" },
    ],
  },
  {
    label: "Logistics",
    links: [{ id: "essentials", label: "Essentials" }],
  },
];

export const navLinks = navGroups.flatMap((g) => g.links);

/** Cross-component signals, so the palette can drive the map and the day switcher. */
export const EVENTS = {
  palette: "vlc:palette",
  spot: "vlc:spot",
  day: "vlc:day",
} as const;

export function goTo(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
