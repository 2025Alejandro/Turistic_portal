"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { destinations } from "@/lib/destinations";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { compareVerdict, dimensionRows } from "@/lib/compareVerdict";
import type { Destination } from "@/lib/types/destination";

const MAX_SELECT = 3;

function slugToId(slug: string): number | undefined {
  return destinations.find((d) => d.slug === slug)?.id;
}

export default function CompararClient() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    const a = searchParams.get("a");
    const b = searchParams.get("b");
    const c = searchParams.get("c");
    const slugs = [a, b, c].filter(Boolean) as string[];
    if (slugs.length === 0) return;
    const ids = slugs
      .map((s) => slugToId(s))
      .filter((id): id is number => id != null)
      .slice(0, MAX_SELECT);
    if (ids.length > 0) setSelected(ids);
  }, [searchParams]);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < MAX_SELECT ? [...prev, id] : prev
    );
  };

  const selectedDests = useMemo(
    () => selected.map((id) => destinations.find((d) => d.id === id)).filter(Boolean) as Destination[],
    [selected]
  );

  const verdict = useMemo(() => compareVerdict(selectedDests), [selectedDests]);

  const dimensionKeys = selectedDests.length > 0 ? dimensionRows(selectedDests[0]).map((r) => r.dimension) : [];

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Comparar" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Comparar destinos
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Selecciona hasta 3 destinos. Puedes abrir esta página desde una ficha con el botón &quot;Añadir a
            comparar&quot; o compartiendo URL con parámetros <code className="text-xs bg-gray-100 px-1">?a=slug&b=slug</code>.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {destinations.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => toggle(d.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mexico-accent ${
                selected.includes(d.id)
                  ? "bg-mexico-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {d.icon} {d.name}
            </button>
          ))}
        </div>

        {selectedDests.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            Selecciona uno o más destinos arriba para comparar.
          </p>
        ) : (
          <div className="space-y-8">
            <section className="bg-mexico-bg border border-mexico-secondary/20 rounded-xl p-6">
              <h2 className="text-lg font-bold text-mexico-secondary mb-3 font-[family-name:var(--font-display)]">
                Veredicto comparativo
              </h2>
              <p className="text-xs text-gray-500 mb-3">
                Generado con reglas sobre los datos del sitio (no sustituye asesoría personalizada).
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2">
                {verdict.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </section>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                <thead>
                  <tr className="bg-mexico-secondary text-white">
                    <th className="text-left p-4 font-semibold w-40">Dimensión</th>
                    {selectedDests.map((d) => (
                      <th key={d.id} className="text-left p-4 font-semibold min-w-[140px]">
                        <Link href={`/destino/${d.slug}`} className="hover:underline flex items-center gap-2">
                          <span>{d.icon}</span>
                          {d.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {dimensionKeys.map((dim, rowIdx) => (
                    <tr key={dim} className={rowIdx % 2 === 0 ? "bg-gray-50/50" : ""}>
                      <td className="p-4 font-medium text-gray-700 text-sm">{dim}</td>
                      {selectedDests.map((d) => {
                        const row = dimensionRows(d).find((r) => r.dimension === dim);
                        return (
                          <td key={d.id} className="p-4 text-gray-600 text-sm align-top">
                            {row?.value ?? "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr className="bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700">Presupuesto MXN/día (est.)</td>
                    {selectedDests.map((d) => (
                      <td key={d.id} className="p-4 text-gray-600 text-sm">
                        ${d.estimatedBudgetRange.min.toLocaleString("es-MX")} – $
                        {d.estimatedBudgetRange.max.toLocaleString("es-MX")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-700">Popularidad / índice</td>
                    {selectedDests.map((d) => (
                      <td key={d.id} className="p-4 text-gray-600 text-sm">
                        {d.popularity}/100 · interés {d.touristInterestIndex}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="p-4 font-medium text-gray-700">Tips</td>
                    {selectedDests.map((d) => (
                      <td key={d.id} className="p-4 text-gray-600 text-sm">
                        <ul className="list-disc list-inside space-y-0.5">
                          {d.tips.slice(0, 3).map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
