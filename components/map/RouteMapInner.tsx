"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Masked } from "../Masked";

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  label: string;
  blurb?: string;
  maps?: string;
  badge?: string;
}

function numberIcon(badge: string) {
  return L.divIcon({
    className: "",
    html: `<div class="vlc-pin num"><span>${badge}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28],
  });
}

function Fit({ points }: { points: MapPoint[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 14);
      return;
    }
    map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), {
      padding: [40, 40],
    });
  }, [points, map]);
  return null;
}

export default function RouteMapInner({
  points,
  line = true,
}: {
  points: MapPoint[];
  line?: boolean;
}) {
  const center: [number, number] = points.length
    ? [points[0].lat, points[0].lng]
    : [39.4699, -0.3763];

  return (
    <MapContainer
      center={center}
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
      <Fit points={points} />
      {line && points.length > 1 && (
        <Polyline
          positions={points.map((p) => [p.lat, p.lng])}
          pathOptions={{
            color: "#17497f",
            weight: 3,
            opacity: 0.75,
            dashArray: "3 8",
          }}
        />
      )}
      {points.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={numberIcon(p.badge ?? "•")}
        >
          <Popup>
            <div className="p-4">
              <h3 className="t-h3 pr-6">{p.label}</h3>
              {p.blurb && (
                <p className="t-caption mt-1">
                  <Masked text={p.blurb} />
                </p>
              )}
              {p.maps && (
                <a
                  href={p.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid mt-3"
                >
                  Google Maps ↗
                </a>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
