import Hero from "@/components/Hero";
import Link from "next/link";
import { destinations } from "@/lib/destinations";
import DestinationCard from "@/components/DestinationCard";
import { Compass, Map, BarChart3, GitCompare } from "lucide-react";

export default function HomePage() {
  const featured = destinations
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6);

  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link
            href="/explorar"
            className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-mexico-primary/30 transition-all group"
          >
            <div className="p-3 rounded-lg bg-mexico-secondary/10 text-mexico-secondary group-hover:bg-mexico-secondary group-hover:text-white transition-colors">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Explorar</h3>
              <p className="text-sm text-gray-500">
                Filtra {destinations.length} destinos (México 100) por categoría, macro región y presupuesto
              </p>
            </div>
          </Link>
          <Link
            href="/mapa"
            className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-mexico-primary/30 transition-all group"
          >
            <div className="p-3 rounded-lg bg-mexico-secondary/10 text-mexico-secondary group-hover:bg-mexico-secondary group-hover:text-white transition-colors">
              <Map className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Mapa</h3>
              <p className="text-sm text-gray-500">Ubica cada destino en el mapa de México</p>
            </div>
          </Link>
          <Link
            href="/estadisticas"
            className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-mexico-primary/30 transition-all group"
          >
            <div className="p-3 rounded-lg bg-mexico-secondary/10 text-mexico-secondary group-hover:bg-mexico-secondary group-hover:text-white transition-colors">
              <BarChart3 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Estadísticas</h3>
              <p className="text-sm text-gray-500">Gráficos de popularidad y planificación</p>
            </div>
          </Link>
          <Link
            href="/comparar"
            className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg hover:border-mexico-primary/30 transition-all group"
          >
            <div className="p-3 rounded-lg bg-mexico-secondary/10 text-mexico-secondary group-hover:bg-mexico-secondary group-hover:text-white transition-colors">
              <GitCompare className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Comparar</h3>
              <p className="text-sm text-gray-500">Compara hasta 3 destinos lado a lado</p>
            </div>
          </Link>
        </section>

        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
              Destinos más populares
            </h2>
            <Link href="/explorar" className="text-mexico-primary font-medium hover:underline text-sm">
              Ver todos →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((dest, i) => (
              <DestinationCard key={dest.id} destination={dest} index={i} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
