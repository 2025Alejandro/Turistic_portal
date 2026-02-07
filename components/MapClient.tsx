"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type MarkerType = {
  id: number;
  slug: string;
  name: string;
  lat: number;
  lng: number;
  category: string;
  icon: string;
};

function CenterOnMexico() {
  const map = useMap();
  map.setView([23.6345, -102.5528], 5);
  return null;
}

export default function MapClient({ markers }: { markers: MarkerType[] }) {
  const router = useRouter();

  const defaultIcon = useCallback(() => {
    return L.divIcon({
      className: "custom-marker",
      html: `<span style="font-size:24px">📍</span>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });
  }, []);

  return (
    <div className="w-full h-[500px]">
      <MapContainer
        center={[23.6345, -102.5528]}
        zoom={5}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <CenterOnMexico />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((m) => (
          <Marker
            key={m.id}
            position={[m.lat, m.lng]}
            icon={defaultIcon()}
            eventHandlers={{
              click: () => router.push(`/destino/${m.slug}`),
            }}
          >
            <Popup>
              <div className="text-center min-w-[140px]">
                <span className="text-2xl block mb-1">{m.icon}</span>
                <p className="font-bold text-gray-800">{m.name}</p>
                <p className="text-xs text-gray-500">{m.category}</p>
                <button
                  type="button"
                  onClick={() => router.push(`/destino/${m.slug}`)}
                  className="mt-2 text-sm text-mexico-primary font-medium hover:underline"
                >
                  Ver ficha →
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
