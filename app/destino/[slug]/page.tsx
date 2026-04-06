import { notFound } from "next/navigation";
import Link from "next/link";
import { getDestinationBySlug, getRelatedDestinations } from "@/lib/destinations";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/types/destination";
import DestinationCard from "@/components/DestinationCard";
import DestinationDetailSections from "@/components/DestinationDetailSections";

export async function generateStaticParams() {
  const { destinations } = await import("@/lib/destinations");
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: "Destino no encontrado" };
  return {
    title: `${dest.name} | México Explorer`,
    description: dest.description,
  };
}

const quickLinks = [
  { href: "#caracteristicas", label: "Características" },
  { href: "#economia-informe", label: "Informe" },
  { href: "#comparaciones", label: "Comparaciones" },
  { href: "#vibe", label: "Ambiente" },
  { href: "#clima", label: "Clima" },
  { href: "#experiencias", label: "Experiencias" },
  { href: "#hoteles", label: "Hoteles" },
  { href: "#faq", label: "FAQ" },
];

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const related = getRelatedDestinations(dest);
  const categoryLabel = CATEGORY_LABELS[dest.category] || dest.category;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.description,
    touristType: dest.idealTravelerProfile,
    geo: {
      "@type": "GeoCoordinates",
      latitude: dest.lat,
      longitude: dest.lng,
    },
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: dest.location,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-mexico-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs
            items={[
              { label: "Explorar", href: "/explorar" },
              { label: categoryLabel, href: `/categorias/${CATEGORY_SLUGS[dest.category]}` },
              { label: dest.name },
            ]}
          />
          <div className="flex flex-wrap items-start justify-between gap-4 mt-4">
            <div>
              <span className="inline-block px-2 py-1 text-xs font-semibold bg-mexico-accent text-mexico-secondary rounded uppercase tracking-wide mb-2">
                {dest.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-display)]">
                {dest.name} {dest.icon}
              </h1>
              <p className="text-white/90 text-sm mt-1">
                📍 {dest.location} · {dest.region}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/mapa"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
              >
                Ver en mapa
              </Link>
              <Link
                href={`/comparar?a=${encodeURIComponent(dest.slug)}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
              >
                Añadir a comparar
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              <nav
                className="bg-white rounded-xl shadow-md border border-gray-100 p-4"
                aria-label="En esta ficha"
              >
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Saltar a</p>
                <ul className="space-y-1 text-sm">
                  {quickLinks.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-mexico-primary hover:underline">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <Link
                href="/planificador"
                className="block w-full text-center py-3 rounded-xl bg-mexico-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Planificar con presupuesto
              </Link>
              <Link
                href="/explorar"
                className="block w-full text-center py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors text-sm"
              >
                ← Volver al explorador
              </Link>
            </div>
          </aside>
          <div className="lg:col-span-9 order-1 lg:order-2">
            <article className="bg-white rounded-xl shadow-md border border-gray-100 p-6 md:p-8">
              <DestinationDetailSections dest={dest} />
            </article>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-mexico-secondary mb-6 font-[family-name:var(--font-display)]">
              Destinos relacionados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((d, i) => (
                <DestinationCard key={d.id} destination={d} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
