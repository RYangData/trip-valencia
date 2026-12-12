"use client";

import { peniStops, peniNotes, type PeniStop } from "@/lib/peniscola";
import { photo } from "@/lib/photos";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Reveal } from "./Reveal";
import { PhotoCredit } from "./PhotoCredit";

const kindLabel: Record<PeniStop["kind"], string> = {
  sight: "Old town & castle",
  beach: "Beaches",
  food: "Eat",
  nature: "Serra d'Irta",
};

const order: PeniStop["kind"][] = ["sight", "food", "beach", "nature"];

export function Peniscola() {
  const points: MapPoint[] = peniStops.map((p, i) => ({
    id: p.id,
    lat: p.lat,
    lng: p.lng,
    label: p.name,
    blurb: p.blurb,
    maps: p.maps,
    badge: String(i + 1),
  }));

  return (
    <div>
      {/* the trip in one line + the map of it */}
      <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
        <div className="space-y-4">
          <div className="card p-5 sm:p-6">
            <p className="t-label">Went here · day trip</p>
            <h3 className="t-h2 mt-1">A rock, a castle and an antipope</h3>
            <p className="t-body mt-2">
              Walled medieval town on a headland 140 km north of Valencia,
              joined to the mainland by a sand spit. The castle on top belonged
              to the Templars and later to Benedict XIII — the antipope who
              refused to stop being pope and died up there in 1423. Filming spot
              for <em>El Cid</em> and Game of Thrones&apos; Meereen.
            </p>
            <dl className="facts mt-4">
              {[
                ["Distance", "~140 km N of Valencia"],
                ["Drive", "1h30 via AP-7 / N-340"],
                ["Train", "Valencia → Benicarló, then 7 km"],
                ["Province", "Castellón (Baix Maestrat)"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="t-label is-sea">{k}</dt>
                  <dd className="t-body">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="dots card space-y-2 p-5 sm:p-6">
            {peniNotes.map((n) => (
              <li key={n.t} className="t-body">
                <strong className="font-semibold text-seadeep">{n.t}:</strong>{" "}
                {n.d}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-h-[420px]">
          <RouteMap points={points} line={false} className="h-[420px] lg:h-full" />
        </div>
      </div>

      {/* the stops */}
      {order.map((kind) => {
        const group = peniStops.filter((p) => p.kind === kind);
        if (group.length === 0) return null;
        return (
          <div key={kind} className="mt-12">
            <h3 className="t-h2">{kindLabel[kind]}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((p, i) => {
                const pic = photo(p.photoId);
                return (
                  <Reveal key={p.id} delay={Math.min(i, 4) * 0.05}>
                    <article className="card flex h-full flex-col">
                      {pic && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={pic.photo}
                          alt={p.name}
                          loading="lazy"
                          className="card-img h-44 w-full object-cover"
                        />
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <h4 className="t-h3">{p.name}</h4>
                        <p className="t-body mt-2 flex-1">{p.blurb}</p>
                        <a
                          href={p.maps}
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
        );
      })}
    </div>
  );
}
