import { notFound } from "next/navigation";
import { destinations, getDestinationsByCategory } from "@/lib/destinations";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/types/destination";
import Breadcrumbs from "@/components/Breadcrumbs";
import DestinationCard from "@/components/DestinationCard";

const slugToCategory: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([cat, slug]) => [slug, cat])
);

export async function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((slug) => ({ slug: slug as string }));
}

export default function CategoriaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = slugToCategory[slug];
  if (!category) notFound();

  const list = getDestinationsByCategory(category);
  const label = CATEGORY_LABELS[category] || category;

  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs
            items={[
              { label: "Categorías", href: "/explorar" },
              { label: label },
            ]}
          />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            {label}
          </h1>
          <p className="mt-2 text-gray-600">
            {list.length} destino{list.length !== 1 ? "s" : ""} en esta categoría.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((dest, i) => (
            <DestinationCard key={dest.id} destination={dest} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}
