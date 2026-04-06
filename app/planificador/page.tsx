"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { destinations, getCategories, getRegions } from "@/lib/destinations";
import { recommendDestinations, type PlannerInput } from "@/lib/recommendDestinations";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS } from "@/lib/types/destination";

const STORAGE_KEY = "mexico-explorer-planner";

export default function PlanificadorPage() {
  const [budgetMin, setBudgetMin] = useState(1500);
  const [budgetMax, setBudgetMax] = useState(4000);
  const [tripDays, setTripDays] = useState(4);
  const [selCategories, setSelCategories] = useState<string[]>([]);
  const [selRegions, setSelRegions] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [excludeInput, setExcludeInput] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Record<string, unknown>;
        if (typeof p.budgetMin === "number") setBudgetMin(p.budgetMin);
        if (typeof p.budgetMax === "number") setBudgetMax(p.budgetMax);
        if (typeof p.tripDays === "number") setTripDays(p.tripDays);
        if (Array.isArray(p.selCategories)) setSelCategories(p.selCategories as string[]);
        if (Array.isArray(p.selRegions)) setSelRegions(p.selRegions as string[]);
        if (typeof p.tagInput === "string") setTagInput(p.tagInput);
        if (typeof p.excludeInput === "string") setExcludeInput(p.excludeInput);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload = { budgetMin, budgetMax, tripDays, selCategories, selRegions, tagInput, excludeInput };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  }, [hydrated, budgetMin, budgetMax, tripDays, selCategories, selRegions, tagInput, excludeInput]);

  const categories = getCategories();
  const regions = getRegions();

  const tags = useMemo(
    () =>
      tagInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [tagInput]
  );

  const slugSet = useMemo(() => new Set(destinations.map((d) => d.slug)), []);

  const excludeSlugs = useMemo(() => {
    const raw = excludeInput
      .split(/[\s,]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    return raw.filter((s) => slugSet.has(s));
  }, [excludeInput, slugSet]);

  const input: PlannerInput = useMemo(
    () => ({
      budgetDailyMin: budgetMin,
      budgetDailyMax: budgetMax,
      tripDays,
      categories: selCategories.length ? selCategories : undefined,
      regions: selRegions.length ? selRegions : undefined,
      tags: tags.length ? tags : undefined,
      excludeSlugs: excludeSlugs.length ? excludeSlugs : undefined,
    }),
    [budgetMin, budgetMax, tripDays, selCategories, selRegions, tags, excludeSlugs]
  );

  const results = useMemo(() => recommendDestinations(destinations, input, 10), [input]);

  const toggleCat = (c: string) => {
    setSelCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  };

  const toggleReg = (r: string) => {
    setSelRegions((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  };

  return (
    <>
      <div className="bg-gradient-to-r from-mexico-secondary/10 to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Planificador" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Planificador por presupuesto y preferencias
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Indica un rango de gasto diario estimado (MXN), días de viaje y filtros opcionales. Las sugerencias usan
            solo datos del catálogo; son orientativas.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <form className="lg:col-span-5 space-y-6 bg-white p-6 rounded-xl shadow-md border border-gray-100 h-fit lg:sticky lg:top-24">
          <fieldset>
            <legend className="text-sm font-semibold text-gray-800 mb-2">Presupuesto diario (MXN)</legend>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="bmin" className="text-xs text-gray-500">
                  Mínimo
                </label>
                <input
                  id="bmin"
                  type="number"
                  min={0}
                  step={100}
                  value={budgetMin}
                  onChange={(e) => setBudgetMin(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-mexico-primary"
                />
              </div>
              <div>
                <label htmlFor="bmax" className="text-xs text-gray-500">
                  Máximo
                </label>
                <input
                  id="bmax"
                  type="number"
                  min={0}
                  step={100}
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-mexico-primary"
                />
              </div>
            </div>
          </fieldset>
          <div>
            <label htmlFor="days" className="text-sm font-semibold text-gray-800">
              Días de viaje
            </label>
            <input
              id="days"
              type="number"
              min={1}
              max={30}
              value={tripDays}
              onChange={(e) => setTripDays(Number(e.target.value))}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-mexico-primary"
            />
          </div>
          <fieldset>
            <legend className="text-sm font-semibold text-gray-800 mb-2">Categorías (opcional)</legend>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCat(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selCategories.includes(c)
                      ? "bg-mexico-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {CATEGORY_LABELS[c] ?? c}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold text-gray-800 mb-2">Regiones (opcional)</legend>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => toggleReg(r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selRegions.includes(r) ? "bg-mexico-secondary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="tags" className="text-sm font-semibold text-gray-800">
              Etiquetas (separadas por coma)
            </label>
            <input
              id="tags"
              type="text"
              placeholder="ej. lujo, playa, económico"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-mexico-primary"
            />
          </div>
          <div>
            <label htmlFor="exclude" className="text-sm font-semibold text-gray-800">
              Excluir destinos (slugs, coma o espacio)
            </label>
            <textarea
              id="exclude"
              rows={2}
              placeholder="ej. cancun, tulum"
              value={excludeInput}
              onChange={(e) => setExcludeInput(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-mexico-primary text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">
              Solo se ignoran slugs que existan en el catálogo. Excluidos ahora: {excludeSlugs.length}
            </p>
          </div>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-bold text-mexico-secondary">Sugerencias</h2>
          <ul className="space-y-4">
            {results.map((r) => {
              const d = destinations.find((x) => x.slug === r.slug);
              if (!d) return null;
              return (
                <li
                  key={r.slug}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-gray-900">
                      {d.icon} {d.name}{" "}
                      <span className="text-sm font-normal text-gray-500">({d.region})</span>
                    </p>
                    <p className="text-xs text-mexico-primary font-semibold mt-1">Puntuación: {r.score}</p>
                    <ul className="text-sm text-gray-600 mt-2 list-disc list-inside">
                      {r.reasons.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <Link
                      href={`/destino/${d.slug}`}
                      className="text-center px-4 py-2 rounded-lg bg-mexico-primary text-white text-sm font-medium hover:opacity-90"
                    >
                      Ver ficha
                    </Link>
                    <Link
                      href={`/mapa`}
                      className="text-center px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Ver en mapa
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
