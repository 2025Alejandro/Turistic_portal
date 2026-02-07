import { notFound } from "next/navigation";
import Link from "next/link";
import { getDestinationBySlug, getRelatedDestinations } from "@/lib/destinations";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/types/destination";
import DestinationCard from "@/components/DestinationCard";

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

  return (
    <>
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
              <p className="text-white/90 text-sm mt-1">📍 {dest.location}</p>
            </div>
            <Link
              href="/mapa"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
            >
              Ver en mapa
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="font-bold text-mexico-primary mb-2 border-b border-gray-100 pb-2">
                Descripción
              </h2>
              <p className="text-gray-600 leading-relaxed text-justify">
                {dest.description}
              </p>
            </section>
            <section className="bg-orange-50 rounded-xl border-l-4 border-mexico-primary p-4">
              <h2 className="font-bold text-mexico-primary text-sm mb-1">
                💡 Dato curioso
              </h2>
              <p className="text-gray-700 text-sm italic">{dest.funFact}</p>
            </section>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl text-center">
                <div className="text-2xl">📅</div>
                <div className="text-xs text-gray-500 uppercase mt-1">Días rec.</div>
                <div className="font-bold text-mexico-secondary">
                  {dest.days} {dest.days === 1 ? "día" : "días"}
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl text-center">
                <div className="text-2xl">💸</div>
                <div className="text-xs text-gray-500 uppercase mt-1">Costo</div>
                <div className="font-bold text-mexico-secondary">{dest.cost}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl text-center">
                <div className="text-2xl">⭐</div>
                <div className="text-xs text-gray-500 uppercase mt-1">Rating</div>
                <div className="font-bold text-mexico-secondary">
                  {dest.rating}/5
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <section className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="font-bold text-mexico-primary mb-2 border-b border-gray-100 pb-2">
                🗣️ Reseña real
              </h2>
              <blockquote className="italic text-gray-600 bg-gray-50 p-4 rounded-r-lg border-l-2 border-gray-300">
                &ldquo;{dest.review}&rdquo;
                <footer className="text-right text-xs font-bold mt-2 text-gray-400">
                  — {dest.reviewer}
                </footer>
              </blockquote>
            </section>
            <section className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
              <h2 className="font-bold text-mexico-primary mb-2 border-b border-gray-100 pb-2">
                🗺️ Tips de viajero
              </h2>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {dest.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </section>
            <Link
              href="/explorar"
              className="block w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium text-center transition-colors"
            >
              ← Volver a la lista
            </Link>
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
