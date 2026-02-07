import Breadcrumbs from "@/components/Breadcrumbs";
import ChartsSection from "@/components/ChartsSection";

export default function EstadisticasPage() {
  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Estadísticas" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Análisis turístico
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Compara popularidad, costos y tiempo necesario para planear mejor tu viaje.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ChartsSection />
      </div>
    </>
  );
}
