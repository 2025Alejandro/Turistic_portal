import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { destinations } from "@/lib/destinations";
import { MACRO_REGION_SLUGS, isMacroRegionSlug, slugToMacroRegion } from "@/lib/macroRegionRoutes";

export function generateStaticParams() {
  return MACRO_REGION_SLUGS.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function InformeZonaPage({ params }: Props) {
  const { slug } = await params;
  if (!isMacroRegionSlug(slug)) notFound();
  const label = slugToMacroRegion(slug);
  if (!label) notFound();

  const list = destinations.filter((d) => d.macroRegion === label).sort((a, b) => a.name.localeCompare(b.name, "es"));

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs
            items={[{ label: "Informe", href: "/informe" }, { label: `Zona: ${label}` }]}
          />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Macro región: {label}
          </h1>
          <p className="mt-2 text-gray-600">
            {list.length} destinos en el catálogo México 100.{" "}
            <Link href="/informe" className="text-mexico-primary hover:underline">
              Volver al informe
            </Link>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {list.map((d) => (
            <li key={d.id}>
              <Link
                href={`/destino/${d.slug}`}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:border-mexico-primary/50 transition-colors"
              >
                <span className="text-2xl">{d.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900">{d.name}</p>
                  <p className="text-sm text-gray-500">
                    {d.location} · {d.category}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
