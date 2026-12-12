"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { itinerary } from "@/lib/itinerary";
import { EVENTS } from "@/lib/nav";
import { RouteMap, type MapPoint } from "./map/RouteMap";
import { Masked } from "./Masked";

export function Itinerary() {
  const [active, setActive] = useState(itinerary[0].id);
  const day = itinerary.find((d) => d.id === active)!;

  // The search palette can jump straight to a day.
  useEffect(() => {
    const onDay = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener(EVENTS.day, onDay);
    return () => window.removeEventListener(EVENTS.day, onDay);
  }, []);

  const points: MapPoint[] = day.items
    .filter((i) => i.lat != null && i.lng != null)
    .map((i, idx) => ({
      id: `${day.id}-${idx}`,
      lat: i.lat!,
      lng: i.lng!,
      label: i.title,
      blurb: `${i.time} · ${i.detail}`,
      maps: i.maps,
      badge: String(idx + 1),
    }));

  return (
    <div>
      <div
        role="group"
        aria-label="Choose a day"
        className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {itinerary.map((d) => {
          const on = d.id === active;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setActive(d.id)}
              aria-pressed={on}
              className={`card px-4 py-3 text-left transition-colors duration-200 ${
                on ? "!border-sea !bg-sea" : "hover:border-sea"
              }`}
            >
              <span className={`t-h3 block ${on ? "!text-white" : ""}`}>
                {d.date}
              </span>
              <span className={`t-caption block ${on ? "!text-white" : ""}`}>
                {d.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={day.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid gap-4 lg:grid-cols-[1fr_1.05fr]"
        >
          <div className="card p-5 sm:p-6">
            <h3 className="t-h2">{day.title}</h3>
            <p className="t-body mt-2">{day.summary}</p>
            <ol className="mt-6 space-y-5">
              {day.items.map((it, idx) => (
                <li key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="t-caption grid h-7 w-7 flex-none place-items-center rounded-full bg-sea font-semibold !text-white">
                      {it.lat != null
                        ? day.items.filter((x, i) => x.lat != null && i <= idx)
                            .length
                        : "·"}
                    </span>
                    {idx < day.items.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-line" />
                    )}
                  </div>
                  <div className="min-w-0 pb-1">
                    <p className="t-label">{it.time}</p>
                    <h4 className="t-h3 mt-0.5">{it.title}</h4>
                    <p className="t-body mt-1">
                      <Masked text={it.detail} />
                    </p>
                    {it.maps && (
                      <a
                        href={it.maps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-quiet mt-2"
                      >
                        Open in Google Maps ↗
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-h-[380px]">
            <RouteMap
              points={points}
              className="h-[380px] lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:max-h-[640px]"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
