"use client";

import { useState } from "react";
import { destinations } from "@/lib/destinations";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";

const MAX_SELECT = 3;

export default function CompararPage() {
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < MAX_SELECT
          ? [...prev, id]
          : prev
    );
  };

  const selectedDests = selected
    .map((id) => destinations.find((d) => d.id === id))
    .filter(Boolean);

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Comparar" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Comparar destinos
          </h1>
          <p className="mt-2 text-gray-600">
            Selecciona hasta 3 destinos para ver una comparación lado a lado.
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
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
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
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              <thead>
                <tr className="bg-mexico-secondary text-white">
                  <th className="text-left p-4 font-semibold w-32">Atributo</th>
                  {selectedDests.map((d) => (
                    <th key={d!.id} className="text-left p-4 font-semibold">
                      <Link href={`/destino/${d!.slug}`} className="hover:underline flex items-center gap-2">
                        <span>{d!.icon}</span>
                        {d!.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="bg-gray-50/50">
                  <td className="p-4 font-medium text-gray-700">Ubicación</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">{d!.location}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-gray-700">Categoría</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">{d!.category}</td>
                  ))}
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-4 font-medium text-gray-700">Días recomendados</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">{d!.days}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-gray-700">Costo</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">{d!.cost}</td>
                  ))}
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-4 font-medium text-gray-700">Rating</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">⭐ {d!.rating}/5</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-gray-700">Popularidad</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600">{d!.popularity}/100</td>
                  ))}
                </tr>
                <tr className="bg-gray-50/50">
                  <td className="p-4 font-medium text-gray-700">Tips</td>
                  {selectedDests.map((d) => (
                    <td key={d!.id} className="p-4 text-gray-600 text-sm">
                      <ul className="list-disc list-inside space-y-0.5">
                        {d!.tips.slice(0, 3).map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
