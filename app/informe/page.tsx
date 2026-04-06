import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { destinations } from "@/lib/destinations";
import {
  countByMacroRegion,
  costDistributionByMacroRegion,
  topByScore,
  topByPopularity,
} from "@/lib/analytics";
import { MACRO_REGION_PAGE_LINKS } from "@/lib/macroRegionRoutes";

export default function InformePage() {
  const byMacro = countByMacroRegion(destinations);
  const costByMacro = costDistributionByMacroRegion(destinations);
  const topInterest = topByScore(destinations, 8);
  const topPop = topByPopularity(destinations, 8);

  return (
    <>
      <div className="bg-gradient-to-r from-mexico-secondary/15 to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Informe México 100" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Informe — catálogo México 100
          </h1>
          <p className="mt-2 text-gray-600 max-w-3xl">
            Resumen editorial del catálogo ampliado: {destinations.length} destinos con macro regiones, costos
            relativos e índices del sitio. Los datos provienen únicamente de este portal; son orientativos.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <section>
          <h2 className="text-xl font-bold text-mexico-secondary mb-4">Destinos por macro región</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MACRO_REGION_PAGE_LINKS.map(({ slug, label }) => {
              const count = byMacro[label] ?? 0;
              return (
                <Link
                  key={slug}
                  href={`/informe/zonas/${slug}`}
                  className="block rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-mexico-primary/40 hover:shadow-md transition-all"
                >
                  <p className="text-sm text-gray-500">Macro región</p>
                  <p className="text-lg font-bold text-mexico-secondary mt-1">{label}</p>
                  <p className="text-2xl font-bold text-mexico-primary mt-2">{count}</p>
                  <p className="text-xs text-gray-500 mt-1">destinos · Ver listado</p>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-mexico-secondary mb-4">Distribución de costo por macro región</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-mexico-secondary text-white text-left">
                  <th className="p-3">Macro región</th>
                  <th className="p-3">Nivel 1 (económico)</th>
                  <th className="p-3">Nivel 2 (medio)</th>
                  <th className="p-3">Nivel 3 (alto)</th>
                </tr>
              </thead>
              <tbody>
                {costByMacro.map((row) => (
                  <tr key={row.macroRegion} className="border-t border-gray-100">
                    <td className="p-3 font-medium text-gray-800">{row.macroRegion}</td>
                    <td className="p-3 text-gray-600">{row.level1}</td>
                    <td className="p-3 text-gray-600">{row.level2}</td>
                    <td className="p-3 text-gray-600">{row.level3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-mexico-secondary mb-4">Mayor índice de interés turístico</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              {topInterest.map((d) => (
                <li key={d.id}>
                  <Link href={`/destino/${d.slug}`} className="text-mexico-primary hover:underline font-medium">
                    {d.icon} {d.name}
                  </Link>
                  <span className="text-gray-500"> — índice {d.touristInterestIndex}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-bold text-mexico-secondary mb-4">Mayor popularidad (editorial)</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
              {topPop.map((d) => (
                <li key={d.id}>
                  <Link href={`/destino/${d.slug}`} className="text-mexico-primary hover:underline font-medium">
                    {d.icon} {d.name}
                  </Link>
                  <span className="text-gray-500"> — {d.popularity}/100</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <p className="text-xs text-gray-500 border-t border-gray-200 pt-6">
          Explora por zona:{" "}
          {MACRO_REGION_PAGE_LINKS.map(({ slug, label }, i) => (
            <span key={slug}>
              {i > 0 ? " · " : null}
              <Link href={`/informe/zonas/${slug}`} className="text-mexico-primary hover:underline">
                {label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </>
  );
}
