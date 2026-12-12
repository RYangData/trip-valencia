import { Reveal } from "./Reveal";
import { Masked } from "./Masked";

const blocks: { t: string; rows: [string, string][] }[] = [
  {
    t: "Flights",
    rows: [
      ["Out", "Thu 13 Aug · LGW → VLC · 19:40–23:00 · Vueling VY8945 · ⟦booking ref⟧"],
      ["Back", "Sun 16 Aug · VLC → LGW · 22:35–00:05+1 · easyJet U28000 · ⟦booking ref⟧"],
      ["Bags", "Hand luggage only, both legs. Check the Vueling cabin-bag size."],
    ],
  },
  {
    t: "Airport → city",
    rows: [
      ["Metro", "Lines 3 & 5 from the terminal, ~25 min to Colón/Xàtiva. €4.90 incl. the airport supplement."],
      ["Taxi", "€20–25 fixed-ish, ~20 min. The sane option for a 23:00 landing."],
      ["Last metro", "Around 23:30 — cutting it fine on arrival night."],
    ],
  },
  {
    t: "Hire car + IDP",
    rows: [
      ["The catch", "Post-Brexit, Spain expects a UK photocard licence PLUS an International Driving Permit. Andy is sorting one."],
      ["Get it", "£5.50 over the counter at any UK Post Office, same day. Bring passport + licence + photo."],
      ["No IDP?", "Skip the car. Uber/taxi to El Saler is ~€25 each way; the city beaches are tram or a €10 fare."],
      ["Parking", "El Saler and El Palmar have free/cheap car parks. Don't leave anything visible."],
      ["Going south", "Jávea/Dénia is the AP-7 toll road, ~1h15 each way. Cove car parks are tiny and full by 10:00 in August — early start or don't bother."],
      ["Seats", "5 of us: a standard hire car won't take 5 plus beach bags. Book a 7-seater or two cars, and check every driver is named on the rental."],
      ["Drink-driving", "Spain is 0.5 g/l (0.3 for licences under 2 years) and they do roadside checks. Whoever drives Saturday isn't drinking at lunch."],
    ],
  },
  {
    t: "Stay",
    rows: [
      ["Thu", "Vincci Lys, Ciutat Vella. In from 15:00, out 12:00 Fri. Paid in full, ⟦booking ref⟧. Photo ID + booking card at check-in."],
      ["Fri–Sun", "Airbnb by Mercat Central — self check-in via lockbox, 2 bedrooms + terrace. Exact address comes with the booking."],
      ["Sun", "HARD check-out before 11:00 — cleaner arrives on the hour. Bins out, keys in the lockbox."],
      ["Towels", "Airbnb gives one towel set per person for the whole stay. Pack a spare for the beach."],
      ["⚠ 5 of us", "Both bookings predate Nina & Isaac: the Vincci is for 3 adults, the Airbnb sleeps 4. Extend both (or add a room) before 11 Aug, when the Vincci free-cancellation window shuts."],
    ],
  },
  {
    t: "Local rules",
    rows: [
      ["Agua de Valencia", "Cava + orange juice + gin + vodka. Goes down like squash. One jug between three, then switch."],
      ["Paella timing", "A lunch dish, cooked to order, 30–40 min. Book El Palmar. Anyone serving it at 10pm with chorizo is selling you nothing."],
      ["Siesta", "Many kitchens shut 16:00–20:00 and dinner starts 21:00+. Plan lunch big, dinner late."],
      ["Tipping", "Not expected. Round up or leave 5–10% if the service was good."],
      ["August heat", "Mid-30s and humid. Beach or indoors 13:00–17:00; sights early or after 18:00."],
      ["Water", "Tap water is safe. Bars will give you a jug if you ask for agua del grifo."],
    ],
  },
];

export function Essentials() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {blocks.map((b, i) => (
        <Reveal key={b.t} delay={Math.min(i, 4) * 0.05}>
          <div className="card h-full p-5 sm:p-6">
            <h3 className="t-h2">{b.t}</h3>
            <dl className="facts mt-4">
              {b.rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="t-label">{k}</dt>
                  <dd className="t-body">
                    <Masked text={v} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
