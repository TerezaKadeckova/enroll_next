"use client";

import React, { useEffect, useId, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Přibližné hranice České republiky (jihozápad -> severovýchod)
const CZECH_BOUNDS = [
  [48.45, 11.95],
  [51.15, 18.95],
];

const CZECH_CENTER = [49.8175, 15.473];
const DEFAULT_ZOOM = 7;

function MapFocusController({ items, activePartnerId }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !map.getContainer()) return;

    try {
      if (activePartnerId != null) {
        const selected = items.find((item) => item.id === activePartnerId);
        if (
          selected &&
          typeof selected.lat === "number" &&
          typeof selected.lng === "number"
        ) {
          map.flyTo([selected.lat, selected.lng], 12, { duration: 0.6 });
        }
        return;
      }

      const validCoords = items
        .filter((item) => typeof item.lat === "number" && typeof item.lng === "number")
        .map((item) => [item.lat, item.lng]);

      if (validCoords.length === 1) {
        map.setView(validCoords[0], 11);
      } else if (validCoords.length > 1) {
        map.fitBounds(validCoords, {
          padding: [36, 36],
          minZoom: DEFAULT_ZOOM,
          maxZoom: 12,
        });
      } else {
        map.setView(CZECH_CENTER, DEFAULT_ZOOM);
      }
    } catch {
      // Ignoruje přechodový stav při rychlém HMR překreslení
    }
  }, [items, activePartnerId, map]);

  return null;
}

export default function PartnersMap({ items = [], activePartnerId, onSelectPartner }) {
  const mapKey = useId();

  const validItems = useMemo(
    () =>
      items.filter(
        (item) => typeof item.lat === "number" && typeof item.lng === "number"
      ),
    [items]
  );

  return (
    <div className="relative h-[460px] w-full rounded-2xl overflow-hidden z-0 isolation-isolate">
      <MapContainer
        key={mapKey}
        center={CZECH_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={7}
        maxZoom={17}
        maxBounds={CZECH_BOUNDS}
        maxBoundsViscosity={1.0}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapFocusController items={validItems} activePartnerId={activePartnerId} />

        {validItems.map((partner) => (
          <Marker
            key={partner.id}
            position={[partner.lat, partner.lng]}
            icon={defaultIcon}
            eventHandlers={{
              click: () => {
                if (onSelectPartner) onSelectPartner(partner.id);
              },
            }}
          >
            <Popup>
              <div className="space-y-1 text-sm min-w-[200px]">
                <div className="font-bold text-slate-900">{partner.company_name}</div>
                {partner.branch_name && (
                  <div className="text-slate-700">{partner.branch_name}</div>
                )}
                <div className="text-xs text-slate-600">
                  {partner.address ? `${partner.address}, ` : ""}
                  {partner.city}
                </div>
                {partner.phone && (
                  <div className="text-xs pt-1">
                    <strong>Tel.:</strong> {partner.phone}
                  </div>
                )}
                {partner.email && (
                  <div className="text-xs">
                    <strong>E-mail:</strong>{" "}
                    <a href={`mailto:${partner.email}`} className="underline">
                      {partner.email}
                    </a>
                  </div>
                )}
                {partner.website && (
                  <div className="text-xs pt-1">
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      Web partnera ↗
                    </a>
                  </div>
                )}
                {partner.category_note && (
                  <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                    {partner.category_note}
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}