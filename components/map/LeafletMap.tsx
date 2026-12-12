"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Spot } from "@/lib/types";
import { categoryIcon, iconSvg, type IconName } from "../Icon";
import { photo } from "@/lib/photos";
import { Masked } from "../Masked";

function pinIcon(icon: IconName, cls: string) {
  return L.divIcon({
    className: "",
    html: `<div class="vlc-pin ${cls}">${iconSvg(icon)}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -28],
  });
}

function FlyController({ spot }: { spot: Spot | null }) {
  const map = useMap();
  useEffect(() => {
    if (spot) map.flyTo([spot.lat, spot.lng], 15, { duration: 0.8 });
  }, [spot, map]);
  return null;
}

/**
 * Refit the view when the category changes — some pins sit a long way out of
 * town (Costa Blanca coves ~110 km south, Peñíscola ~140 km north), so a fixed
 * Valencia view would leave them off-screen.
 *
 * Framing on ALL pins would zoom the default view so far out that the city
 * becomes an unreadable cluster, so out-of-town pins are excluded from the
 * bounds unless the caller asks for a wide view. Keyed on fitKey so picking a
 * spot doesn't yank the map back out.
 */
function FitToFilter({
  spots,
  fitKey,
  wide,
}: {
  spots: Spot[];
  fitKey: string;
  wide: boolean;
}) {
  const map = useMap();
  useEffect(() => {
    if (spots.length === 0) return;
    if (spots.length === 1) {
      map.setView([spots[0].lat, spots[0].lng], 14);
      return;
    }
    // `wide` is passed explicitly by the caller for coast-spanning categories.
    //
    // This used to infer it from a ratio (include far pins when they were >=30%
    // of what's showing), but that broke once Peñíscola was added: "Everything"
    // landed on 0.29 — one pin from flipping — and Sights tipped to 0.31, which
    // zoomed Valencia's own sights out to an unreadable cluster. An explicit
    // flag stays correct however many out-of-town pins get added later.
    const near = spots.filter((s) => !s.farAway);
    const frame = wide || near.length < 2 ? spots : near;
    map.fitBounds(L.latLngBounds(frame.map((s) => [s.lat, s.lng])), {
      padding: [36, 36],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey, map, wide]);
  return null;
}

export default function LeafletMap({
  spots,
  activeId,
  onSelect,
  favs,
  onToggleFav,
  fitKey,
  wide,
}: {
  spots: Spot[];
  activeId: string | null;
  onSelect: (id: string) => void;
  favs: (id: string) => boolean;
  onToggleFav: (id: string) => void;
  fitKey: string;
  /** Frame the whole coast, not just the city (beach / Peñíscola views). */
  wide: boolean;
}) {
  const active = spots.find((s) => s.id === activeId) ?? null;
  const markerRefs = useRef<Record<string, L.Marker | null>>({});

  useEffect(() => {
    if (activeId && markerRefs.current[activeId]) {
      const t = setTimeout(() => markerRefs.current[activeId]?.openPopup(), 850);
      return () => clearTimeout(t);
    }
  }, [activeId]);

  return (
    <MapContainer
      center={[39.4699, -0.3763]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        // CARTO's free basemaps now answer every request with an "API key
        // required" tile, so the maps use OpenStreetMap's own tiles instead.
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      <FitToFilter spots={spots} fitKey={fitKey} wide={wide} />
      <FlyController spot={active} />

      {spots.map((s) => {
        const isFav = favs(s.id);
        const cls = [s.id === activeId ? "is-active" : "", isFav ? "is-fav" : ""]
          .filter(Boolean)
          .join(" ");
        // Wikimedia manifest photo, or a direct image URL on the spot itself.
        const wiki = photo(s.photoId);
        const pic =
          wiki ??
          (s.image
            ? { photo: s.image, credit: null, licence: null, source: null }
            : null);
        return (
          <Marker
            key={s.id}
            position={[s.lat, s.lng]}
            icon={pinIcon(categoryIcon[s.category], cls)}
            zIndexOffset={s.id === activeId ? 1000 : 0}
            title={s.name}
            alt={s.name}
            ref={(m) => {
              markerRefs.current[s.id] = m;
            }}
            eventHandlers={{ click: () => onSelect(s.id) }}
          >
            {/* hover preview — image + name, no click needed */}
            <Tooltip direction="top" offset={[0, -30]} opacity={1} className="vlc-tip">
              <div className="w-[200px]">
                {pic && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={pic.photo}
                    alt=""
                    loading="lazy"
                    className="h-24 w-full object-cover"
                  />
                )}
                <div className="px-3 py-2">
                  <p className="t-label">{s.area}</p>
                  <p className="t-h3">{s.name}</p>
                </div>
              </div>
            </Tooltip>

            <Popup autoPan keepInView autoPanPadding={[24, 90]} maxWidth={250}>
              <div>
                {pic && (
                  <a
                    href={pic.source ?? s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pic.photo}
                      alt={s.name}
                      loading="lazy"
                      className="h-32 w-full object-cover"
                    />
                  </a>
                )}
                <div className="p-4">
                  <p className="t-label">{s.area}</p>
                  <h3 className="t-h3 mt-0.5 pr-6">{s.name}</h3>
                  <p className="vlc-pop-blurb t-caption mt-1">
                    <Masked text={s.blurb} />
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={s.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-solid"
                    >
                      Google Maps ↗
                    </a>
                    {s.link && (
                      <a
                        href={s.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-quiet"
                      >
                        {s.link.label}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleFav(s.id)}
                      aria-pressed={isFav}
                      className="btn btn-quiet"
                    >
                      {isFav ? "★ Saved" : "☆ Save"}
                    </button>
                  </div>
                  {pic?.credit && (
                    <p className="t-caption mt-3">
                      Photo: {pic.credit}
                      {pic.licence ? ` · ${pic.licence}` : ""} · Wikimedia
                    </p>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
