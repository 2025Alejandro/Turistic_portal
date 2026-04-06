"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { destinations } from "@/lib/destinations";
import Breadcrumbs from "@/components/Breadcrumbs";

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function BuscarPage() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const n = normalize(q.trim());
    if (n.length < 2) return [];
    return destinations.filter((d) => {
      const hay = [
        d.name,
        d.location,
        d.region,
        d.category,
        d.description,
        ...d.tags,
        ...d.highlights,
      ]
        .join(" ")
        .toLowerCase();
      return normalize(hay).includes(n);
    });
  }, [q]);

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Buscar" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Buscar destinos
          </h1>
          <p className="mt-2 text-gray-600">Nombre, estado, región, categoría, etiquetas o descripción.</p>
          <label htmlFor="search-q" className="sr-only">
            Término de búsqueda
          </label>
          <input
            id="search-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Escribe al menos 2 caracteres…"
            className="mt-6 w-full max-w-xl border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-mexico-primary focus:border-mexico-primary"
            autoComplete="off"
          />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {q.trim().length < 2 ? (
          <p className="text-gray-500 text-sm">Introduce un término para filtrar el catálogo.</p>
        ) : results.length === 0 ? (
          <p className="text-gray-500">No hay coincidencias.</p>
        ) : (
          <ul className="divide-y divide-gray-100 bg-white rounded-xl border border-gray-100 shadow-sm">
            {results.map((d) => (
              <li key={d.id}>
                <Link
                  href={`/destino/${d.slug}`}
                  className="flex items-center gap-4 px-4 py-4 hover:bg-mexico-bg/80 transition-colors"
                >
                  <span className="text-3xl">{d.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900">{d.name}</p>
                    <p className="text-sm text-gray-500">
                      {d.location} · {d.region} · {d.category}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
