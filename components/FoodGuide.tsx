"use client";

import { useMemo, useState } from "react";
import { food, kindLabels, foodNotes } from "@/lib/food";
import type { FoodKind } from "@/lib/types";
import { Reveal } from "./Reveal";

const kinds = Object.keys(kindLabels) as FoodKind[];

export function FoodGuide() {
  const [kind, setKind] = useState<FoodKind | "all">("all");
  const list = useMemo(
    () => (kind === "all" ? food : food.filter((f) => f.kind === kind)),
    [kind]
  );

  return (
    <div>
      {/* the four things to know */}
      <div className="mb-8 grid gap-x-8 gap-y-5 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
        {foodNotes.map((n) => (
          <div key={n.t}>
            <h3 className="t-h3">{n.t}</h3>
            <p className="t-caption mt-1">{n.d}</p>
          </div>
        ))}
      </div>

      <div role="group" aria-label="Filter by kind" className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind("all")}
          aria-pressed={kind === "all"}
          className="chip"
        >
          All ({food.length})
        </button>
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className="chip"
          >
            {kindLabels[k]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((f, i) => (
          <Reveal key={f.id} delay={Math.min(i, 6) * 0.04}>
            <article className="card flex h-full flex-col p-5">
              <p className="t-label">{f.area}</p>
              <h3 className="t-h3 mt-1">{f.name}</h3>
              <p className="tag mt-2 whitespace-normal">{f.eat}</p>
              <p className="t-body mt-3 flex-1">{f.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={f.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  Maps ↗
                </a>
                {f.site && (
                  <a
                    href={f.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-quiet"
                  >
                    Website ↗
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
