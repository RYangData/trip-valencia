import { gmaps } from "./food";

export interface PeniStop {
  id: string;
  name: string;
  kind: "sight" | "beach" | "nature" | "food";
  lat: number;
  lng: number;
  blurb: string;
  maps: string;
  photoId?: string;
  /** Coordinates we couldn't verify to street level. */
  approx?: boolean;
}

/**
 * Peñíscola — the day trip we actually did, kept as a reference for next time.
 * ~140 km NORTH of Valencia (note: north, not south like the Albufera/Costa
 * Blanca runs). They carry farAway: true so they do not wreck the default
 * city map framing — see lib/spots.ts and map/LeafletMap.tsx.
 *
 * Coordinates geocoded via OpenStreetMap Nominatim, bounded to the Castellón
 * coast (lon ≈ +0.40 — it's EAST of the meridian, which is easy to get wrong).
 */
export const peniStops: PeniStop[] = [
  {
    id: "peniscastle",
    name: "Castell de Peñíscola (Papa Luna)",
    kind: "sight",
    lat: 40.35887,
    lng: 0.40762,
    blurb:
      "Templar castle on a 64 m rock, later home of Benedict XIII — the antipope 'Papa Luna' who died here in 1423. Ramparts run right round the top; the sea views are the whole point. Where El Cid and Game of Thrones (Meereen) were filmed.",
    maps: gmaps("Castillo de Peñíscola Castellón"),
    photoId: "peniscastle",
  },
  {
    id: "penioldtown",
    name: "Casco antiguo (walled old town)",
    kind: "sight",
    lat: 40.35863,
    lng: 0.40677,
    blurb:
      "Whitewashed lanes stacked up the rock inside the Renaissance walls, all leading to the castle. Steep, cobbled, and genuinely lovely once the coach parties thin out late afternoon.",
    maps: gmaps("Casco Antiguo Peñíscola Castellón"),
    photoId: "penioldtown",
  },
  {
    id: "penibufador",
    name: "El Bufador",
    kind: "sight",
    lat: 40.35698,
    lng: 0.40732,
    blurb:
      "Blowhole in the rock below the walls — a sea cave that booms and spouts when there's swell. Signposted off the walk round the base of the old town. Nothing to see on a flat day.",
    maps: gmaps("El Bufador Peñíscola Castellón"),
    photoId: "penibufador",
  },
  {
    id: "peniportalfosc",
    name: "Portal Fosc",
    kind: "sight",
    lat: 40.35863,
    lng: 0.40677,
    blurb:
      "The 'dark gate' — original arched entrance through the walls from the port side. The nicest way into the old town on foot.",
    maps: gmaps("Portal Fosc Peñíscola"),
  },
  {
    id: "peniartilleria",
    name: "Parc d'Artilleria gardens",
    kind: "sight",
    lat: 40.35957,
    lng: 0.40796,
    blurb:
      "Terraced gardens on the old gun platform beside the castle. Free, quiet, and the best spot for the photo back along Playa Norte.",
    maps: gmaps("Parque de Artillería Peñíscola"),
  },
  {
    id: "penipuerto",
    name: "Port de Peñíscola",
    kind: "food",
    lat: 40.35715,
    lng: 0.40422,
    blurb:
      "Working fishing harbour under the walls. The seafood restaurants along here are the reason to eat in town — Vinaròs prawns (langostino de Vinaròs) are the local speciality, plus suquet de peix and fideuà.",
    maps: gmaps("Puerto de Peñíscola Castellón"),
  },
  {
    id: "peniplayanorte",
    name: "Playa Norte",
    kind: "beach",
    lat: 40.38113,
    lng: 0.40898,
    blurb:
      "The long sweep of sand running north from the old town — 5 km of it, shallow and calm, with the castle framed at one end. Busiest and easiest; promenade of bars behind.",
    maps: gmaps("Playa Norte Peñíscola Castellón"),
    photoId: "peniplayanorte",
  },
  {
    id: "peniplayasur",
    name: "Playa Sur",
    kind: "beach",
    lat: 40.35777,
    lng: 0.40308,
    blurb:
      "Smaller strip on the south side of the rock, by the port. Quieter than Norte and handier for the old town.",
    maps: gmaps("Playa Sur Peñíscola Castellón"),
  },
  {
    id: "peniirta",
    name: "Parc Natural de la Serra d'Irta",
    kind: "nature",
    lat: 40.31738,
    lng: 0.30941,
    blurb:
      "Undeveloped coastal sierra immediately south — scrubby hills dropping to empty coves, with marked walking and cycling tracks. The antidote to the resort strip.",
    maps: gmaps("Parque Natural Sierra de Irta Castellón"),
    photoId: "peniirta",
  },
  {
    id: "penibadum",
    name: "Torre Badum",
    kind: "nature",
    lat: 40.32198,
    lng: 0.36309,
    blurb:
      "16th-century watchtower on the Irta cliffs, reached on foot or by bike from the Pebret track. Best viewpoint on this stretch of coast.",
    maps: gmaps("Torre Badum Peñíscola Castellón"),
  },
  {
    id: "penipebret",
    name: "Platja del Pebret",
    kind: "beach",
    lat: 40.30797,
    lng: 0.35196,
    blurb:
      "Wild pebble-and-dune beach inside the Irta park, no development at all. Park at the track and walk in. No facilities, no shade.",
    maps: gmaps("Playa del Pebret Peñíscola Castellón"),
  },
];

/** Practical notes from the visit — the bits worth remembering. */
export const peniNotes: { t: string; d: string }[] = [
  {
    t: "Getting there",
    d: "~140 km north of Valencia, 1h30 by car on the AP-7/N-340. By train it's Valencia → Benicarló-Peñíscola (~1h45 on the Euromed/regional), then a 10-min bus or taxi the last 7 km — the station is not in Peñíscola itself.",
  },
  {
    t: "Park at the bottom",
    d: "Don't try to drive up into the walled town. Use the car parks along the seafront or by the port and walk up — it's 5 minutes.",
  },
  {
    t: "Castle timing",
    d: "Go late afternoon: the coach day-trippers clear out, the light on the walls is better, and it's cooler on the climb. Small entry fee, and it's a proper set of steps.",
  },
  {
    t: "Eat at the port",
    d: "Skip the main-drag tourist menus and eat along the harbour. Langostino de Vinaròs, suquet de peix, fideuà. Lunch is the big meal here as everywhere on this coast.",
  },
  {
    t: "Worth a night?",
    d: "Doable as a long day trip from Valencia, but the town is at its best in the evening once the crowds go. If you'd repeat it, stay over.",
  },
];
