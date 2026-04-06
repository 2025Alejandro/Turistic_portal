import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { destinations } from "@/lib/destinations";

export const metadata = {
  title: "Acerca e informe | México Explorer",
  description: "Metodología, enlaces externos, hoteles y limitaciones del portal México Explorer.",
};

export default function AcercaPage() {
  return (
    <>
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs items={[{ label: "Acerca" }]} />
          <h1 className="text-3xl font-bold text-mexico-secondary font-[family-name:var(--font-display)]">
            Acerca del proyecto
          </h1>
          <p className="mt-2 text-gray-600">Informe ejecutivo y avisos legales breves.</p>
        </div>
      </div>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <section className="mb-10">
          <h2 className="text-xl font-bold text-mexico-secondary mb-3">Qué es México Explorer</h2>
          <p className="text-gray-700 leading-relaxed">
            Portal educativo con {destinations.length} destinos mexicanos en el catálogo México 100 (20 tomados del
            proyecto base tipo <code className="text-xs bg-gray-100 px-1">Proyecto.txt</code> y 80 ampliados según el
            criterio del informe de referencia <strong>Proyecto_actualizado_2.txt</strong>; conviene conservar una copia
            en <code className="text-xs bg-gray-100 px-1">referencias/</code> del repositorio). Los
            textos, índices de popularidad, presupuestos
            estimados y recomendaciones de hoteles son <strong>editoriales</strong> y sirven para demostrar
            visualización de datos y UX; no sustituyen información oficial de autoridades ni cotizaciones reales.
          </p>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-bold text-mexico-secondary mb-3">Hoteles y enlaces de reserva</h2>
          <p className="text-gray-700 leading-relaxed">
            Los enlaces tipo búsqueda en Booking.com u otros sitios son <strong>informativos</strong>. No garantizamos
            precios, disponibilidad ni condiciones. México Explorer no actúa como intermediario de reservas salvo que
            se indique expresamente en el futuro. Revisa siempre el sitio del proveedor antes de pagar.
          </p>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-bold text-mexico-secondary mb-3">Planificador y comparador</h2>
          <p className="text-gray-700 leading-relaxed">
            El planificador por presupuesto y el veredicto del comparador aplican <strong>heurísticas</strong> sobre los
            campos del JSON (costo, días, etiquetas, etc.). Los resultados son orientativos y reproducibles (sin
            aleatoriedad en tiempo de ejecución para el contenido).
          </p>
        </section>
        <section className="mb-10">
          <h2 className="text-xl font-bold text-mexico-secondary mb-3">Datos y validación</h2>
          <p className="text-gray-700 leading-relaxed">
            La fuente única es <code className="text-sm bg-gray-100 px-1 rounded">lib/data/destinations.json</code>,
            validada en build con Zod. Cualquier cambio debe mantener el esquema para que la aplicación compile.
          </p>
        </section>
        <p>
          <Link href="/explorar" className="text-mexico-primary font-medium hover:underline">
            Volver al explorador
          </Link>
        </p>
      </article>
    </>
  );
}
