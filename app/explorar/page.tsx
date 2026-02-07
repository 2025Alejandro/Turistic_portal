"use client";

import { useMemo, useState } from "react";
import { destinations } from "@/lib/destinations";
import DestinationCard from "@/components/DestinationCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS } from "@/lib/types/destination";

export default function ExplorarPage() {
  const [category, setCategory] = useState<string>("all");
  const [budget, setBudget] = useState<string>("all");

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchCat = category === "all" || d.category === category;
      const matchBud = budget === "all" || d.cost === budget;
      return matchCat && matchBud;
    });
  }, [category, budget]);

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Explorar" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Explorador de Destinos
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Filtra por categoría y presupuesto. Haz clic en cualquier tarjeta para ver la ficha completa del destino.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 sticky top-24 space-y-6">
              <h2 className="font-bold text-lg text-mexico-secondary border-b border-gray-200 pb-2">
                Filtrar por
              </h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mexico-primary focus:border-mexico-primary bg-gray-50"
                >
                  <option value="all">Todas las categorías</option>
                  {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Presupuesto</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mexico-primary focus:border-mexico-primary bg-gray-50"
                >
                  <option value="all">Cualquier presupuesto</option>
                  <option value="Bajo">💰 Económico</option>
                  <option value="Medio">💰💰 Moderado</option>
                  <option value="Alto">💰💰💰 Lujo / Alto</option>
                </select>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">
                  Resultados: <span className="font-bold text-mexico-primary">{filtered.length}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setBudget("all");
                  }}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.length === 0 ? (
                <p className="col-span-full text-center py-12 text-gray-500">
                  No hay destinos con estos filtros. Prueba con otras opciones.
                </p>
              ) : (
                filtered.map((dest, i) => (
                  <DestinationCard key={dest.id} destination={dest} index={i} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
