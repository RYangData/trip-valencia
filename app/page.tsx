import { Nav } from "@/components/Nav";
import { Palette } from "@/components/Palette";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { MapExplorer } from "@/components/map/MapExplorer";
import { Itinerary } from "@/components/Itinerary";
import { FoodGuide } from "@/components/FoodGuide";
import { Beaches } from "@/components/Beaches";
import { Essentials } from "@/components/Essentials";
import { Stays } from "@/components/Stays";
import { Wayco } from "@/components/Wayco";
import { Peniscola } from "@/components/Peniscola";
import { spots } from "@/lib/spots";

export default function Home() {
  return (
    <>
      <Nav />
      <Palette />
      <main className="flex-1">
        <Hero />

        <Section
          id="map"
          eyebrow="One map, everything"
          title="The map"
          intro={`All ${spots.length} pins — sights, beaches, food, drink, nightlife, the coworkings, both beds and the airport. Filter by category, click a pin or a card.`}
        >
          <MapExplorer />
        </Section>

        <Section
          id="itinerary"
          eyebrow="Thu → Sun"
          title="Day by day"
          intro="Switch days; the mini-map follows the numbered stops."
        >
          <Itinerary />
        </Section>

        <Section
          id="stay"
          eyebrow="Two beds"
          title="Where we're staying"
          intro="Vincci Lys Thursday, the Central Market flat Friday to Sunday. Both confirmed."
        >
          <Stays />
        </Section>

        <Section
          id="work"
          eyebrow="Friday, 9–6"
          title="Wayco coworking"
          intro="All four Valencia sites, walking distance from the Thursday hotel, and what a day pass actually costs. Pizarro is the one booked."
        >
          <Wayco />
        </Section>

        <Section
          id="food"
          eyebrow="Eat & drink"
          title="Food & drink"
          intro="Paella country, the rice houses, the markets, Ruzafa, horchata and agua de Valencia. All on the map too."
        >
          <FoodGuide />
        </Section>

        <Section
          id="beaches"
          eyebrow="Sand"
          title="Beaches"
          intro="City strip north to south, the local drives, then the Costa Blanca coves around Jávea and Dénia."
        >
          <Beaches />
        </Section>

        <Section
          id="peniscola"
          eyebrow="Been there · for next time"
          title="Peñíscola"
          intro="The day trip we did, written up as a reference: what's worth seeing, where to eat, and what we'd do differently."
        >
          <Peniscola />
        </Section>

        <Section
          id="essentials"
          eyebrow="Logistics"
          title="Essentials"
          intro="Flights, transfers, the IDP problem and the local rules."
        >
          <Essentials />
        </Section>
      </main>

      <footer className="border-t border-line px-4 pb-28 pt-10 text-center lg:pb-10">
        <div className="rule mx-auto mb-5 w-20" />
        <p className="t-h3">Valencia · 13–16 Aug 2026</p>
        <p className="t-caption mt-1">Richard · Ben · Andy · Nina · Isaac</p>
      </footer>
    </>
  );
}
