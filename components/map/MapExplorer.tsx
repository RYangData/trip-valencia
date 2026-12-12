"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { spots, categoryLabels } from "@/lib/spots";
import type { Category } from "@/lib/types";
import { useStringSet } from "@/lib/useLocalStorage";
import { EVENTS } from "@/lib/nav";
import { Masked } from "../Masked";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="t-body grid h-full w-full place-items-center bg-[#dceaf4]">
      Loading Valencia…
    </div>
  ),
});

const cats = Object.keys(categoryLabels) as Category[];

export function MapExplorer() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cat, setCat] = useState<Category | "all">("all");
  const [onlyFavs, setOnlyFavs] = useState(false);
  // Zoom out to the whole coast (Peñíscola in the north → Dénia in the south)
  // instead of just the city. Off by default so the city stays readable.
  const [wide, setWide] = useState(false);

  const favs = useStringSet("vlc:favs");
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = useMemo(
    () =>
      spots.filter((s) => {
        if (cat !== "all" && s.category !== cat) return false;
        if (onlyFavs && !favs.has(s.id)) return false;
        return true;
      }),
    [cat, onlyFavs, favs]
  );

  // The search palette can open any place: clear the filters so its pin exists.
  useEffect(() => {
    const onSpot = (e: Event) => {
      setCat("all");
      setOnlyFavs(false);
      setActiveId((e as CustomEvent<string>).detail);
    };
    window.addEventListener(EVENTS.spot, onSpot);
    return () => window.removeEventListener(EVENTS.spot, onSpot);
  }, []);

  const selectFromMap = (id: string) => {
    setActiveId(id);
    cardRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div>
      <div
        role="group"
        aria-label="Filter the map"
        className="mb-4 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setCat("all")}
          aria-pressed={cat === "all"}
          className="chip"
        >
          Everything ({spots.length})
        </button>
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className="chip"
          >
            {categoryLabels[c]}
          </button>
        ))}
        <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setOnlyFavs((v) => !v)}
          aria-pressed={onlyFavs}
          className="chip"
        >
          ★ Saved{favs.size ? ` (${favs.size})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setWide((v) => !v)}
          aria-pressed={wide}
          className="chip"
          title="Zoom out to the whole coast: Peñíscola down to Dénia"
        >
          Whole coast
        </button>
      </div>

      <div className="card grid overflow-hidden lg:grid-cols-[1fr_360px]">
        <div className="h-[440px] sm:h-[540px] lg:h-[620px]">
          <LeafletMap
            spots={filtered}
            activeId={activeId}
            onSelect={selectFromMap}
            favs={favs.has}
            onToggleFav={favs.toggle}
            fitKey={`${cat}:${onlyFavs}:${wide}`}
            wide={wide}
          />
        </div>

        <div className="thin-scroll flex max-h-[380px] flex-col overflow-y-auto border-t border-line sm:max-h-[540px] lg:max-h-[620px] lg:border-l lg:border-t-0">
          {filtered.length === 0 && (
            <p className="t-body p-6 text-center">
              Nothing saved yet. Open a pin and press Save, or switch off the
              Saved filter.
            </p>
          )}
          {filtered.map((s) => {
            const isActive = s.id === activeId;
            return (
              <button
                key={s.id}
                type="button"
                ref={(el) => {
                  cardRefs.current[s.id] = el;
                }}
                onClick={() => setActiveId(s.id)}
                aria-pressed={isActive}
                className={`border-b border-l-[3px] border-b-line px-4 py-3 text-left transition-colors last:border-b-0 ${
                  isActive
                    ? "border-l-orange bg-sanddeep"
                    : "border-l-transparent hover:bg-sand"
                }`}
              >
                <p className="t-label">
                  {categoryLabels[s.category]} · {s.area}
                </p>
                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                  <h3 className="t-h3 truncate">{s.name}</h3>
                  {favs.has(s.id) && (
                    <span className="text-orange" aria-label="Saved">
                      ★
                    </span>
                  )}
                </div>
                <p className="t-caption mt-1 line-clamp-2">
                  <Masked text={s.blurb} />
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
