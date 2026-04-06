"use client";

import { useId, useMemo } from "react";
import dynamic from "next/dynamic";
import Breadcrumbs from "@/components/Breadcrumbs";
import { destinations } from "@/lib/destinations";
import Link from "next/link";

const MapClient = dynamic(() => import("@/components/MapClient"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-gray-200 rounded-xl animate-pulse flex items-center justify-center text-gray-500">
      Cargando mapa...
    </div>
  ),
});

export default function MapaPage() {
  const mapInstanceKey = useId().replace(/:/g, "");

  const markers = useMemo(
    () =>
      destinations.map((d) => ({
        id: d.id,
        slug: d.slug,
        name: d.name,
        lat: d.lat,
        lng: d.lng,
        category: d.category,
        icon: d.icon,
      })),
    []
  );

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Mapa" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Mapa de destinos
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Ubicación de los {destinations.length} destinos del catálogo México 100. Los marcadores cercanos se agrupan
            en clusters: amplía el zoom o haz clic en un cluster para desplegarlo. Clic en un pin abre la ficha.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg bg-white">
          <MapClient key={mapInstanceKey} markers={markers} />
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {destinations.map((d) => (
            <Link
              key={d.id}
              href={`/destino/${d.slug}`}
              className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-100 hover:border-mexico-primary/50 hover:shadow transition-all text-sm"
            >
              <span className="text-xl">{d.icon}</span>
              <span className="font-medium text-gray-800 truncate">{d.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
