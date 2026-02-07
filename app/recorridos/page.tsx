import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getDestinationBySlug } from "@/lib/destinations";

const recorridos = [
  {
    id: "ruta-maya",
    name: "Ruta Maya",
    description: "Yucatán y Quintana Roo: ruinas, playas y cenotes en 7 días.",
    days: 7,
    slug: "ruta-maya",
    destinos: ["cancun", "chichen-itza", "tulum", "playa-del-carmen", "cozumel", "merida"],
  },
  {
    id: "ruta-colonial",
    name: "Ruta Colonial",
    description: "Centro de México: ciudades patrimonio y pueblos mágicos en 5 días.",
    days: 5,
    slug: "ruta-colonial",
    destinos: ["ciudad-de-mexico", "guanajuato", "san-miguel-de-allende", "guadalajara"],
  },
  {
    id: "naturaleza-extrema",
    name: "Naturaleza extrema",
    description: "Cascadas, cañones y selva en Chiapas, Oaxaca y Huasteca.",
    days: 6,
    slug: "naturaleza",
    destinos: ["hierve-el-agua", "oaxaca", "huasteca-potosina", "canon-del-sumidero", "palenque"],
  },
];

export default function RecorridosPage() {
  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Recorridos" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Recorridos temáticos
          </h1>
          <p className="mt-2 text-gray-600">
            Rutas sugeridas que combinan varios destinos para una experiencia completa.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recorridos.map((r) => (
            <article
              key={r.id}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="bg-mexico-secondary text-white p-6">
                <h2 className="text-xl font-bold font-[family-name:var(--font-display)]">
                  {r.name}
                </h2>
                <p className="text-white/90 text-sm mt-1">{r.description}</p>
                <p className="text-mexico-accent font-semibold mt-2">{r.days} días</p>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-800 mb-3">Incluye:</h3>
                <ul className="space-y-2">
                  {r.destinos.map((slug) => {
                    const d = getDestinationBySlug(slug);
                    if (!d) return null;
                    return (
                      <li key={d.id}>
                        <Link
                          href={`/destino/${d.slug}`}
                          className="flex items-center gap-2 text-gray-600 hover:text-mexico-primary transition-colors"
                        >
                          <span>{d.icon}</span>
                          {d.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
