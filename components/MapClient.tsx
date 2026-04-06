"use client";

import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";

type MarkerType = {
  id: number;
  slug: string;
  name: string;
  lat: number;
  lng: number;
  category: string;
  icon: string;
};

const MEXICO_CENTER: L.LatLngTuple = [23.6345, -102.5528];
const DEFAULT_ZOOM = 5;

type LeafletWithCluster = typeof L & {
  markerClusterGroup: (options?: Record<string, unknown>) => L.LayerGroup;
};

export default function MapClient({ markers }: { markers: MarkerType[] }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routerRef = useRef(router);
  routerRef.current = router;

  const markersKey = useMemo(
    () => markers.map((m) => `${m.id}-${m.slug}`).join("|"),
    [markers]
  );

  const markerIcon = useMemo(
    () =>
      L.divIcon({
        className: "custom-marker",
        html: `<span style="font-size:24px">📍</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      }),
    []
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(el, {
      center: MEXICO_CENTER,
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: true,
    });

    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const openDestino = (slug: string) => {
      routerRef.current.push(`/destino/${slug}`);
    };

    const Lc = L as LeafletWithCluster;
    const cluster = Lc.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 56,
    });

    markers.forEach((m) => {
      const marker = L.marker([m.lat, m.lng], { icon: markerIcon });
      marker.bindTooltip(`${m.icon} ${m.name} — ${m.category}\n(Clic para ver la ficha)`, {
        direction: "top",
        sticky: true,
      });
      marker.on("click", () => {
        openDestino(m.slug);
      });
      cluster.addLayer(marker);
    });

    map.addLayer(cluster);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [markersKey, markerIcon, markers]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[500px] relative z-0 rounded-xl overflow-hidden bg-gray-100"
    />
  );
}
