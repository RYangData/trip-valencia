"use client";

import { beaches } from "@/lib/beaches";
import { photo } from "@/lib/photos";
import { Reveal } from "./Reveal";
import { PhotoCredit } from "./PhotoCredit";

const groups = [
  {
    key: "city" as const,
    title: "City strip",
    note: "North → south, all reachable by tram, metro or a €10 taxi.",
  },
  {
    key: "daytrip" as const,
    title: "Day trips",
    note: "Car (or Uber) jobs, all ~20 min. El Saler is Sunday's plan; Port Saplaya if you'd rather a marina lunch.",
  },
  {
    key: "costablanca" as const,
    title: "Costa Blanca coves — Jávea & Dénia",
    note: "Saturday's plan. The clear-water ones — 1h15+ each way, so it's a whole day and needs the car.",
    callout:
      "This is Saturday now (Ben's shout): ~2h30 driving round trip, so leave by 09:00 — cove car parks are tiny and full by 10:00 in August, which is the whole game. Coves first, late lunch in Dénia for the red prawns. El Saler and the Albufera paella moved to Sunday instead, since they're 20 minutes away.",
  },
];

export function Beaches() {
  return (
    <div className="space-y-12">
      {groups.map((g) => (
        <div key={g.key}>
          <h3 className="t-h2">{g.title}</h3>
          <p className="t-body mt-1 max-w-2xl">{g.note}</p>
          {"callout" in g && g.callout && (
            <p className="t-body mt-3 max-w-3xl border-l-[3px] border-orange pl-4">
              <strong className="font-semibold text-seadeep">Worth it? </strong>
              {g.callout}
            </p>
          )}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beaches
              .filter((b) => b.group === g.key)
              .map((b, i) => {
                const pic = photo(b.photoId);
                return (
                  <Reveal key={b.id} delay={Math.min(i, 5) * 0.05}>
                    <article className="card flex h-full flex-col">
                      {pic && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={pic.photo}
                          alt={b.name}
                          loading="lazy"
                          className="card-img h-44 w-full object-cover"
                        />
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <p className="t-label">{b.distance}</p>
                        <h4 className="t-h3 mt-1">{b.name}</h4>
                        <p className={`tag mt-2 ${b.warning ? "is-warn" : ""}`}>
                          {b.vibe}
                        </p>
                        {b.warning && (
                          <p className="t-caption mt-2 font-semibold !text-orangedeep">
                            Warning: {b.warning}
                          </p>
                        )}
                        <p className="t-body mt-3 flex-1">{b.blurb}</p>
                        <a
                          href={b.maps}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-quiet mt-4 w-fit"
                        >
                          Maps ↗
                        </a>
                        <PhotoCredit pic={pic} />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}
