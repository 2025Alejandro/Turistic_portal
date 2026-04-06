"use client";

import { useEffect, useMemo, useState } from "react";
import { destinations, getRegions, getMacroRegions } from "@/lib/destinations";
import DestinationCard from "@/components/DestinationCard";
import DestinationPreviewModal from "@/components/DestinationPreviewModal";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS } from "@/lib/types/destination";
import Link from "next/link";

const REGIONS = getRegions();
const MACRO_REGIONS = getMacroRegions();
const PAGE_SIZE = 12;

export default function ExplorarPage() {
  const [category, setCategory] = useState<string>("all");
  const [budget, setBudget] = useState<string>("all");
  const [region, setRegion] = useState<string>("all");
  const [macroRegion, setMacroRegion] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchCat = category === "all" || d.category === category;
      const matchBud = budget === "all" || d.cost === budget;
      const matchReg = region === "all" || d.region === region;
      const matchMacro = macroRegion === "all" || d.macroRegion === macroRegion;
      return matchCat && matchBud && matchReg && matchMacro;
    });
  }, [category, budget, region, macroRegion]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [category, budget, region, macroRegion]);

  const paged = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  return (
    <>
      <DestinationPreviewModal slug={previewSlug} onClose={() => setPreviewSlug(null)} />
      <div className="bg-gradient-to-r from-white to-mexico-bg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Explorar" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Explorador de destinos
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Catálogo México 100: filtra por categoría, región editorial, macro región y presupuesto. Paginación de{" "}
            {PAGE_SIZE} fichas por página. Cada ficha incluye informe económico, comparaciones y ambiente.
          </p>
          <Link
            href="/planificador"
            className="inline-flex mt-4 px-4 py-2 rounded-xl bg-mexico-primary text-white text-sm font-medium hover:bg-mexico-primary/90 transition-colors"
          >
            Ir al planificador con presupuesto →
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 lg:sticky lg:top-24 space-y-6">
              <h2 className="font-bold text-lg text-mexico-secondary border-b border-gray-200 pb-2">
                Filtrar por
              </h2>
              <div>
                <label htmlFor="cat" className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <select
                  id="cat"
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
                <label htmlFor="reg" className="block text-sm font-medium text-gray-700 mb-2">
                  Región
                </label>
                <select
                  id="reg"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mexico-primary focus:border-mexico-primary bg-gray-50"
                >
                  <option value="all">Todas las regiones</option>
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="macro" className="block text-sm font-medium text-gray-700 mb-2">
                  Macro región
                </label>
                <select
                  id="macro"
                  value={macroRegion}
                  onChange={(e) => setMacroRegion(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mexico-primary focus:border-mexico-primary bg-gray-50"
                >
                  <option value="all">Todas (México 100)</option>
                  {MACRO_REGIONS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bud" className="block text-sm font-medium text-gray-700 mb-2">
                  Presupuesto
                </label>
                <select
                  id="bud"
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
                <p className="text-xs text-gray-400 mb-2">
                  Página {currentPage} de {totalPages}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory("all");
                    setBudget("all");
                    setRegion("all");
                    setMacroRegion("all");
                  }}
                  className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <p className="text-sm text-gray-600">
                {filtered.length === 0 ? (
                  "Sin resultados"
                ) : (
                  <>
                    Mostrando {(currentPage - 1) * PAGE_SIZE + 1}–
                    {Math.min(currentPage * PAGE_SIZE, filtered.length)} de {filtered.length}
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.length === 0 ? (
                <p className="col-span-full text-center py-12 text-gray-500">
                  No hay destinos con estos filtros. Prueba con otras opciones.
                </p>
              ) : (
                paged.map((dest, i) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    index={(currentPage - 1) * PAGE_SIZE + i}
                    onPreview={(slug) => setPreviewSlug(slug)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
