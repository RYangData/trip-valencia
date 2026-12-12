"use client";

import { motion, useReducedMotion } from "motion/react";
import { itinerary } from "@/lib/itinerary";
import { Icon } from "./Icon";
import { Masked } from "./Masked";

const flights = [
  {
    dir: "Out",
    when: "Thu 13 Aug",
    route: "LGW → VLC",
    time: "19:40 – 23:00",
    op: "Vueling VY8945 · ⟦booking ref⟧",
  },
  {
    dir: "Back",
    when: "Sun 16 Aug",
    route: "VLC → LGW",
    time: "22:35 – 00:05+1",
    op: "easyJet U28000 · ⟦booking ref⟧",
  },
];

// The button's hover text is counted from the itinerary, never typed in.
const stops = itinerary.reduce((n, d) => n + d.items.length, 0);

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <picture>
        <source media="(min-width: 700px)" srcSet="/img/hero-1920.jpg" />
        <img
          src="/img/hero-960.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[35%_50%]"
        />
      </picture>

      <div className="mx-auto max-w-6xl px-4 pb-6 pt-36 sm:px-6 sm:pb-10 sm:pt-44">
        <motion.div {...rise(0)} className="glass max-w-3xl rounded-2xl p-5 sm:p-8">
          <p className="t-label is-sea">13 – 16 August 2026 · Valencia, Spain</p>
          <h1 className="t-display mt-3">
            Valencia
            <span className="block text-orange">Boys Trip</span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {["Richard", "Ben", "Andy", "Nina", "Isaac"].map((n) => (
              <span key={n} className="tag">
                {n}
              </span>
            ))}
          </div>
          <p className="t-caption mt-2 text-ink">
            5 of us · 3 nights · hand luggage only
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#itinerary" className="btn btn-primary btn-lg cta">
              <span className="cta-labels">
                <span className="cta-a">Day by day</span>
                <span className="cta-b" aria-hidden="true">
                  {itinerary.length} days · {stops} stops
                </span>
              </span>
              <Icon name="arrow" size={16} className="cta-arrow" />
            </a>
            <a href="#map" className="btn btn-quiet btn-lg">
              The map
            </a>
          </div>
        </motion.div>

        <motion.div {...rise(0.12)} className="mt-3 grid max-w-3xl gap-3 sm:grid-cols-2">
          {flights.map((f) => (
            <div key={f.dir} className="glass rounded-2xl p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="t-label is-sea">{f.dir}</span>
                <span className="t-caption text-ink">{f.when}</span>
              </div>
              <p className="t-h2 mt-1">{f.route}</p>
              <p className="t-h3 text-sea">{f.time}</p>
              <p className="t-caption mt-1 text-ink">
                <Masked text={f.op} />
              </p>
            </div>
          ))}
        </motion.div>

        <p className="t-caption mt-3 w-fit rounded-full bg-seadeep/70 px-3 py-1 text-white">
          Photo: City of Arts and Sciences, Diego Delso, CC BY-SA 3.0
        </p>
      </div>
    </section>
  );
}
