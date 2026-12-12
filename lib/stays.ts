import { gmaps } from "./food";

export interface Stay {
  id: string;
  name: string;
  nights: string;
  dates: string;
  checkIn: string;
  checkOut: string;
  address: string;
  room: string;
  notes: string[];
  maps: string;
  link?: { label: string; href: string };
  image?: string;
  ref?: string;
}

/** Both beds, confirmed. Vincci from the Booking.com confirmation email. */
export const stays: Stay[] = [
  {
    id: "vinccilys",
    name: "Vincci Lys",
    nights: "1 night",
    dates: "Thu 13 → Fri 14 Aug",
    checkIn: "Thu 13 Aug, from 15:00",
    checkOut: "Fri 14 Aug, until 12:00",
    address: "Ciutat Vella, Valencia · ⟦street address⟧",
    room: "Vincci Room with extra bed · 3 adults",
    notes: [
      "⚠ Booked for 3 — Nina & Isaac aren't on this reservation. Add a second room or they'll be turned away at check-in.",
      "Paid in full via Booking.com — nothing to pay at the property.",
      // Booking.com PIN deliberately NOT published here — it can cancel the
      // booking and this site is a public URL. It's in the confirmation email.
      "⟦booking ref⟧ (the cancel/modify PIN is in the email, not on here).",
      "Bring photo ID and the card used to book; cardholder must match the guest name (Richard).",
      "Breakfast is €18.70 per person per night, not included.",
      "Property tel: ⟦phone⟧.",
    ],
    maps: gmaps("Vincci Lys Hotel Valencia"),
  },
  {
    id: "airbnb",
    name: "Airbnb — near Central Market",
    nights: "2 nights",
    dates: "Fri 14 → Sun 16 Aug",
    checkIn: "Fri 14 Aug · self check-in, lockbox",
    checkOut: "Sun 16 Aug, BEFORE 11:00",
    address: "Ciutat Vella, steps from Mercat Central (exact address on booking)",
    room: "Entire flat · 2 bedrooms, 3 beds, 1 bath · sleeps 4",
    notes: [
      "⚠ Listed capacity is 4 and we're 5 — message the host about a sofa bed / extra guest fee, or sort a second place. One bathroom for five as well.",
      "Airbnb listing: ⟦listing name⟧ · ⟦listing link⟧ · ⟦host name⟧. 4.75★ (193 reviews).",
      "Terrace with a hammock, exposed wood beams, AC, wifi and a dedicated workspace — handy for Friday's work session.",
      "Check-out is strictly before 11:00 — the cleaner arrives at 11:00.",
      "On leaving: bin bags out (dumpsters two blocks right), wet towels in the shower tray, keys back in the lockbox.",
      "One set of towels and sheets per person for the whole stay — pack a spare towel for the beach.",
    ],
    maps: gmaps("Mercat Central Valencia"),
  },
];
