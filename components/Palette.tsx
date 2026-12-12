"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { navGroups, EVENTS, goTo } from "@/lib/nav";
import { itinerary } from "@/lib/itinerary";
import { spots } from "@/lib/spots";
import { Icon } from "./Icon";

interface Item {
  id: string;
  group: "Sections" | "Days" | "Places";
  label: string;
  hint: string;
  /** Longer text that is searched (whole words only) but not shown. */
  more?: string;
  run: () => void;
}

const items: Item[] = [
  ...navGroups.flatMap((g) =>
    g.links.map<Item>((l) => ({
      id: `s-${l.id}`,
      group: "Sections",
      label: l.label,
      hint: g.label,
      run: () => goTo(l.id),
    }))
  ),
  ...itinerary.map<Item>((d) => ({
    id: `d-${d.id}`,
    group: "Days",
    label: d.date,
    hint: d.label,
    run: () => {
      window.dispatchEvent(new CustomEvent(EVENTS.day, { detail: d.id }));
      goTo("itinerary");
    },
  })),
  ...spots.map<Item>((s) => ({
    id: `p-${s.id}`,
    group: "Places",
    label: s.name,
    hint: s.area,
    more: s.blurb,
    run: () => {
      window.dispatchEvent(new CustomEvent(EVENTS.spot, { detail: s.id }));
      goTo("map");
    },
  })),
];

const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/**
 * Fuzzy score, lower is better, -1 is no match. A straight substring wins;
 * otherwise the letters must appear in order without straying far apart.
 */
function score(query: string, text: string) {
  const q = fold(query);
  const t = fold(text);
  const at = t.indexOf(q);
  if (at >= 0) return at;
  let from = 0;
  let gaps = 0;
  for (const ch of q) {
    const i = t.indexOf(ch, from);
    if (i < 0) return -1;
    if (from > 0) gaps += i - from;
    from = i + 1;
  }
  return gaps <= q.length ? 100 + gaps : -1;
}

const groupOrder: Item["group"][] = ["Sections", "Days", "Places"];

export function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const show = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setQ("");
      setCursor(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) setOpen(false);
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENTS.palette, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENTS.palette, show);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(() => {
    const query = q.trim();
    const rank = (it: Item) => {
      const a = score(query, it.label);
      const b = score(query, it.hint);
      const c = it.more && fold(it.more).includes(fold(query)) ? 300 : -1;
      const best = Math.min(
        ...[a, b < 0 ? -1 : b + 50, c].filter((n) => n >= 0),
        Infinity
      );
      return best === Infinity ? -1 : best;
    };
    const hits = query
      ? items
          .map((it) => ({ it, s: rank(it) }))
          .filter((x) => x.s >= 0)
          .sort((a, b) => a.s - b.s)
          .map((x) => x.it)
      : items.filter((it) => it.group !== "Places");
    // Grouped for display; the flat order is what the arrow keys walk.
    return groupOrder.flatMap((g) => hits.filter((h) => h.group === g).slice(0, 8));
  }, [q]);

  const close = (restore = true) => {
    setOpen(false);
    if (restore) opener.current?.focus();
  };

  const run = (it: Item) => {
    close(false);
    it.run();
  };

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [cursor, results]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (results.length ? (c + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) =>
        results.length ? (c - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[cursor]) run(results[cursor]);
    } else if (e.key === "Tab") {
      // Keep focus in the dialog: the input is the only stop.
      e.preventDefault();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-start justify-center px-3 pt-[10vh]"
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close search"
        className="absolute inset-0 h-full w-full cursor-default bg-seadeep/45"
        onClick={() => close()}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search places and sections"
        className="glass relative flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="search" className="flex-none text-sea" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setCursor(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[cursor]?.id}
            aria-label="Search"
            placeholder="Search places, days and sections"
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-inksoft"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={() => close()}
            aria-label="Close search"
            className="grid h-11 w-11 flex-none place-items-center rounded-full text-sea hover:bg-sea/10"
          >
            <Icon name="close" />
          </button>
        </div>

        <div
          id="palette-list"
          ref={listRef}
          role="listbox"
          aria-label="Results"
          className="thin-scroll flex-1 overflow-y-auto p-2"
        >
          {results.length === 0 && (
            <p className="t-body p-6 text-center">
              Nothing matches “{q}”. Try a place, a day or a section.
            </p>
          )}
          {groupOrder.map((g) => {
            const group = results.filter((r) => r.group === g);
            if (!group.length) return null;
            return (
              <div key={g} role="group" aria-label={g}>
                <p className="t-label is-sea px-3 pb-1 pt-3">{g}</p>
                {group.map((it) => {
                  const idx = results.indexOf(it);
                  const on = idx === cursor;
                  return (
                    <div
                      key={it.id}
                      id={it.id}
                      role="option"
                      aria-selected={on}
                      onClick={() => run(it)}
                      onMouseMove={() => setCursor(idx)}
                      className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 ${
                        on ? "bg-sea text-white" : "text-seadeep"
                      }`}
                    >
                      <span className="truncate font-semibold">{it.label}</span>
                      <span
                        className={`t-caption max-w-[45%] flex-none truncate ${
                          on ? "text-white" : ""
                        }`}
                      >
                        {it.hint}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <p className="t-caption hidden border-t border-line px-4 py-2.5 text-ink sm:block">
          ↑ ↓ to move · Enter to go · Esc to close · ⌘K or Ctrl K from anywhere
        </p>
      </div>
    </div>
  );
}
