import type { DayPlan } from "./types";
import { gmaps } from "./food";

export const itinerary: DayPlan[] = [
  {
    id: "thu",
    date: "Thu 13 Aug",
    label: "Land late",
    title: "LGW → VLC, straight into the Old Town",
    summary: "Wheels down 23:00. Bags dropped, one drink, done.",
    items: [
      {
        time: "19:40",
        title: "LGW → VLC · Vueling VY8945",
        detail: "Direct, hand luggage only. ⟦booking ref⟧. Lands 23:00 local. NOTE: refs cover the original 3 — Nina & Isaac need their own flights confirmed.",
      },
      {
        time: "23:00",
        title: "Land at Valencia Airport",
        detail:
          "Metro line 3/5 runs until ~23:30 (€4.90). Taxi is the safe call at this hour — ~€20–25, but 5 of you won't fit in one, so plan on two cabs or a pre-booked van.",
        lat: 39.4893,
        lng: -0.4816,
        maps: gmaps("Valencia Airport VLC Manises"),
      },
      {
        time: "23:40",
        title: "Check in — Vincci Lys",
        detail:
          "Ciutat Vella. Vincci Room with extra bed, all three of you. Paid in full, ⟦booking ref⟧ — just photo ID and the booking card. Out by 12:00 Friday.",
        lat: 39.4699,
        lng: -0.3763,
        maps: gmaps("Vincci Lys Hotel Valencia"),
      },
      {
        time: "00:15",
        title: "Late drink — Old Town or Ruzafa",
        detail:
          "Carrer dels Cavallers (5 min walk) still serving late. Ruzafa is 10 min if you want the busier option.",
        lat: 39.4757,
        lng: -0.38,
        maps: gmaps("Carrer dels Cavallers Valencia"),
      },
    ],
  },
  {
    id: "fri",
    date: "Fri 14 Aug",
    label: "Work day",
    title: "Two working, the rest exploring",
    summary:
      "Richard & Ben on laptops, Andy, Nina & Isaac on the city. Hotel out at 12:00, Airbnb in after. Ruzafa dinner, beach club after.",
    items: [
      {
        time: "09:00",
        title: "Work base — Wayco Pizarro",
        detail:
          "Carrer de Pizarro 13, a 7-min walk from the Vincci. Day pass €40 + IVA (≈€48), August hours 08:00–18:00 — buy it online before you go. Abastos is the cheap alternative at €25 + IVA. Or just work from the Airbnb once you're in.",
        lat: 39.4677,
        lng: -0.3723,
        maps: gmaps("Wayco Pizarro Carrer de Pizarro 13 Valencia"),
      },
      {
        time: "10:00",
        title: "Andy, Nina & Isaac: Old Town loop",
        detail:
          "Plaza de la Virgen → Cathedral & Miguelete tower → La Lonja → Mercat Central. All within 10 minutes of each other.",
        lat: 39.4757,
        lng: -0.3752,
        maps: gmaps("Catedral de Valencia El Miguelete"),
      },
      {
        time: "12:00",
        title: "Check out Vincci Lys → Airbnb",
        detail:
          "Out by 12:00. Over to the Central Market flat — self check-in via the lockbox, so no host to meet. Terrace, hammock, 2 bedrooms. Leave bags at the Vincci desk if you're early.",
        lat: 39.4739,
        lng: -0.3797,
        maps: gmaps("Mercat Central Valencia"),
      },
      {
        time: "13:30",
        title: "Lunch: Central Bar, Mercat Central",
        detail: "Ricard Camarena's market counter. Best bocadillo in town, stools only.",
        lat: 39.4739,
        lng: -0.3795,
        maps: gmaps("Central Bar Ricard Camarena Mercat Central Valencia"),
      },
      {
        time: "16:00",
        title: "Andy, Nina & Isaac: City of Arts & Sciences + Turia",
        detail:
          "Walk or bike the Turia riverbed south to Calatrava's complex. Late-afternoon light is the one.",
        lat: 39.4545,
        lng: -0.3514,
        maps: gmaps("Ciudad de las Artes y las Ciencias Valencia"),
      },
      {
        time: "21:00",
        title: "Dinner — Ruzafa",
        detail:
          "Canalla Bistro if you book, otherwise crawl the streets off Mercat de Russafa. Start at Ubik or Olhöps.",
        lat: 39.461,
        lng: -0.3735,
        maps: gmaps("Canalla Bistro Valencia"),
      },
      {
        time: "00:00",
        title: "Out — Marina Beach Club or Akuarela",
        detail:
          "Marina Beach Club for the polished version (dress up), Akuarela Playa for later and cheaper. 15 min taxi.",
        lat: 39.4611,
        lng: -0.3252,
        maps: gmaps("Marina Beach Club Valencia"),
      },
    ],
  },
  {
    id: "sat",
    date: "Sat 15 Aug",
    label: "Dénia & Xàbia",
    title: "The coast day — Costa Blanca coves",
    summary:
      "Early start, ~1h20 south. Coves at Xàbia, lunch in Dénia, back for the night out. Needs the car (or two).",
    items: [
      {
        time: "08:30",
        title: "Pick up the hire car — early",
        detail:
          "Get on the road by 09:00: cove car parks are full by 10:00 in August. CAVEAT: UK licence + International Driving Permit. 5 of us now, so check the car actually seats 5 with bags — or take two.",
        lat: 39.4658,
        lng: -0.3773,
        maps: gmaps("car hire Estació del Nord Valencia"),
      },
      {
        time: "10:15",
        title: "Cala Granadella (Xàbia)",
        detail:
          "The headline cove — pebbles, pine cliffs, swimming-pool water. Get there before 10:00 if you can: the access road fills and Xàbia often closes it to cars and runs a shuttle. Two chiringuitos, great snorkelling.",
        lat: 38.7298,
        lng: 0.1968,
        maps: gmaps("Cala Granadella Xàbia Alicante"),
      },
      {
        time: "12:00",
        title: "Or Cala Portitxol / Sardinera",
        detail:
          "Backups if Granadella's shut: Portitxol for the postcard island view (small car park), or Sardinera — no road, 15-min walk down from the Creu de Portitxol mirador, near-empty. Skip Cala Ambolo, it's closed for rockfall.",
        lat: 38.7584,
        lng: 0.2216,
        maps: gmaps("Platja del Portitxol Xàbia Alicante"),
      },
      {
        time: "14:30",
        title: "Lunch — Dénia (Les Rotes)",
        detail:
          "20 min north to Dénia. Restaurante Mena on the Les Rotes cliffs for paella with a sea view (70 years there, book it), or Ca Nano next door. Order the red Dénia prawn — it's what the town is known for.",
        lat: 38.8245,
        lng: 0.1568,
        maps: gmaps("Restaurante Mena Les Rotes Dénia Alicante"),
      },
      {
        time: "17:00",
        title: "Dénia town & castle",
        detail:
          "Walk off lunch: castle over the old town, marina full of terraces. Or swim the Les Rotes coves — clearest water on this coast, but it's stone not sand.",
        lat: 38.843,
        lng: 0.1075,
        maps: gmaps("Castell de Dénia Alicante"),
      },
      {
        time: "19:00",
        title: "Drive back (~1h15)",
        detail:
          "AP-7 toll road back to Valencia. Whoever's driving is off the agua de Valencia — Spain is 0.5 g/l, and 0.3 for licences under two years.",
        lat: 39.4739,
        lng: -0.3797,
        maps: gmaps("Mercat Central Valencia"),
      },
      {
        time: "21:30",
        title: "Dinner + night out",
        detail:
          "Back to the Airbnb, then El Cabanyal for seafood (Casa Montaña for vermut) or straight into Ruzafa. Book something for 5 — walk-ins for a table that size are a gamble in August.",
        lat: 39.4629,
        lng: -0.335,
        maps: gmaps("Bodega Casa Montaña Valencia"),
      },
    ],
  },
  {
    id: "sun",
    date: "Sun 16 Aug",
    label: "El Saler + fly",
    title: "El Saler, paella lunch, then VLC at 22:35",
    summary:
      "Out of the flat by 11:00 (hard deadline). Everything close today — El Saler beach, a proper paella lunch, then the airport.",
    items: [
      {
        time: "10:30",
        title: "Check out — BEFORE 11:00",
        detail:
          "Cleaner arrives at 11:00 sharp. Bins out (dumpsters two blocks right), wet towels in the shower tray, keys back in the lockbox. Bags go in the car for the day.",
        lat: 39.4739,
        lng: -0.3797,
        maps: gmaps("Mercat Central Valencia"),
      },
      {
        time: "11:15",
        title: "Horchata + fartons",
        detail: "Santa Catalina in the Old Town, or Daniel's counter in Mercado de Colón. Cures most things.",
        lat: 39.4746,
        lng: -0.3766,
        maps: gmaps("Horchatería Santa Catalina Valencia"),
      },
      {
        time: "12:15",
        title: "El Saler beach",
        detail:
          "20 min south — wide sand behind the pine belt, inside the Albufera park. Free parking, and the closest proper beach day to the airport run.",
        lat: 39.3812,
        lng: -0.3236,
        maps: gmaps("Playa El Saler Valencia"),
      },
      {
        time: "14:30",
        title: "Paella lunch — pick one",
        detail:
          "BOOK IT for 5. La Dehesa right on El Saler sand (order the rice with the table). Or 25 min on to El Palmar for the real thing — Arrocería Maribel (Bib Gourmand) or El Rek. Closest option is El Mirador de Pinedo, 10 min back toward the city.",
        lat: 39.3798,
        lng: -0.3239,
        maps: gmaps("La Dehesa del Saler restaurante El Saler Valencia"),
      },
      {
        time: "16:30",
        title: "Albufera mirador (optional)",
        detail:
          "10 min from El Palmar — lagoon viewpoint and the boat jetties. Flat-bottomed boat trips ~30 min, ~€6 a head, cash. Easy to slot in before the airport.",
        lat: 39.3486,
        lng: -0.3392,
        maps: gmaps("Mirador de la Albufera Gola de Pujol Valencia"),
      },
      {
        time: "19:00",
        title: "Return the hire car",
        detail: "Check whether the booking is airport or city drop-off. Airport drop is easier for a 22:35 flight.",
        lat: 39.4893,
        lng: -0.4816,
        maps: gmaps("Valencia Airport VLC Manises"),
      },
      {
        time: "20:35",
        title: "At VLC — easyJet U28000",
        detail: "VLC → LGW 22:35, lands 00:05+1. ⟦booking ref⟧. Direct, hand luggage only.",
        lat: 39.4893,
        lng: -0.4816,
        maps: gmaps("Valencia Airport VLC Manises"),
      },
    ],
  },
];
