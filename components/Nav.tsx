"use client";

import { useEffect, useRef, useState } from "react";
import { navGroups, navLinks, EVENTS } from "@/lib/nav";
import { Icon, type IconName } from "./Icon";

const tabs: { id: string; label: string; icon: IconName }[] = [
  { id: "map", label: "Map", icon: "map" },
  { id: "itinerary", label: "Days", icon: "calendar" },
  { id: "food", label: "Food", icon: "food" },
];

const openPalette = () => window.dispatchEvent(new Event(EVENTS.palette));

export function Nav() {
  const [active, setActive] = useState("");
  const [sheet, setSheet] = useState(false);
  const moreRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    for (const id of ["top", ...navLinks.map((l) => l.id)]) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!sheet) return;
    sheetRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheet(false);
        moreRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet]);

  const inTabs = tabs.some((t) => t.id === active);

  return (
    <>
      <header className="glass sticky top-0 z-[1000] !border-x-0 !border-t-0 !border-b-line !shadow-none">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="t-h3 flex h-11 items-center whitespace-nowrap">
            Valencia<span className="text-orange">.</span>
          </a>

          <nav aria-label="Sections" className="hidden items-center lg:flex">
            {navGroups.map((g, gi) => (
              <div
                key={g.label}
                role="group"
                aria-label={g.label}
                className={`flex items-center ${
                  gi ? "ml-2 border-l border-line pl-2 xl:ml-3 xl:pl-3" : ""
                }`}
              >
                <span className="t-label mr-1 hidden whitespace-nowrap xl:inline" aria-hidden="true">
                  {g.label}
                </span>
                {g.links.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    aria-current={active === l.id ? "true" : undefined}
                    className={`t-caption flex h-10 items-center whitespace-nowrap rounded-full px-3 font-semibold transition-colors ${
                      active === l.id
                        ? "bg-sea text-white"
                        : "text-sea hover:bg-sea/10"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <button
            type="button"
            onClick={openPalette}
            className="btn btn-quiet"
            aria-label="Search places and sections"
            aria-keyshortcuts="Meta+K Control+K"
          >
            <Icon name="search" size={16} />
            <span>Search</span>
            <kbd className="hidden font-sans text-inksoft sm:inline">⌘K</kbd>
          </button>
        </div>
      </header>

      {/* Phone and tablet: bottom tab bar, with the full grouped list in a sheet */}
      <nav
        aria-label="Sections"
        className="glass fixed inset-x-3 bottom-3 z-[1000] grid grid-cols-4 rounded-2xl p-1 lg:hidden"
      >
        {tabs.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            onClick={() => setSheet(false)}
            aria-current={active === t.id ? "true" : undefined}
            className={`t-caption flex h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${
              active === t.id ? "bg-sea text-white" : "text-sea"
            }`}
          >
            <Icon name={t.icon} size={20} />
            {t.label}
          </a>
        ))}
        <button
          ref={moreRef}
          type="button"
          onClick={() => setSheet((v) => !v)}
          aria-expanded={sheet}
          aria-controls="more-sheet"
          className={`t-caption flex h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${
            sheet || (active && active !== "top" && !inTabs)
              ? "bg-sea text-white"
              : "text-sea"
          }`}
        >
          <Icon name="more" size={20} />
          More
        </button>
      </nav>

      {sheet && (
        <div className="fixed inset-0 z-[999] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full cursor-default bg-seadeep/40"
            onClick={() => setSheet(false)}
          />
          <div
            id="more-sheet"
            ref={sheetRef}
            role="dialog"
            aria-label="All sections"
            className="glass absolute inset-x-3 bottom-[5.5rem] max-h-[70vh] overflow-y-auto rounded-2xl p-4"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              {navGroups.map((g) => (
                <div key={g.label}>
                  <p className="t-label is-sea px-3">{g.label}</p>
                  {g.links.map((l) => (
                    <a
                      key={l.id}
                      href={`#${l.id}`}
                      onClick={() => setSheet(false)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={`mt-1 flex h-11 items-center rounded-xl px-3 font-semibold ${
                        active === l.id ? "bg-sea text-white" : "text-seadeep"
                      }`}
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
