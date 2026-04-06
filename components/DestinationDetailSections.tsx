import type { Destination } from "@/lib/types/destination";

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="font-bold text-mexico-primary mb-2 border-b border-gray-100 pb-2 scroll-mt-24 text-lg"
    >
      {children}
    </h2>
  );
}

export default function DestinationDetailSections({
  dest,
  showHotelDisclaimer = true,
}: {
  dest: Destination;
  showHotelDisclaimer?: boolean;
}) {
  return (
    <div className="space-y-8">
      <section id="caracteristicas" className="scroll-mt-24">
        <SectionTitle>Características principales</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {dest.keyCharacteristics.map((k, i) => (
            <div
              key={i}
              title={k.detail}
              className="inline-flex flex-col sm:flex-row sm:items-center gap-1 px-3 py-2 rounded-lg bg-mexico-bg border border-gray-200 text-sm"
            >
              <span className="font-semibold text-mexico-secondary">{k.label}</span>
              {k.value != null && k.value !== "" && (
                <span className="text-gray-600">: {k.value}</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Presupuesto estimado (MXN/día, editorial): ${dest.estimatedBudgetRange.min.toLocaleString("es-MX")} – $
          {dest.estimatedBudgetRange.max.toLocaleString("es-MX")} · Días sugeridos: {dest.typicalTripDaysSuggested}
        </p>
      </section>

      <section id="descripcion">
        <SectionTitle>Descripción</SectionTitle>
        <p className="text-gray-600 leading-relaxed text-justify">{dest.description}</p>
      </section>

      <section className="bg-orange-50 rounded-xl border-l-4 border-mexico-primary p-4">
        <h3 className="font-bold text-mexico-primary text-sm mb-1">Dato curioso</h3>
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
          <div className="font-bold text-mexico-secondary">{dest.rating}/5</div>
        </div>
      </div>

      <section id="identidad">
        <SectionTitle>Identidad y diferenciación</SectionTitle>
        <p className="text-gray-600 text-sm mb-3">{dest.identityAndCharacter}</p>
        <p className="text-gray-600 text-sm">{dest.touristDifferentiation}</p>
      </section>

      <section id="economia-informe">
        <SectionTitle>Panorama económico (editorial)</SectionTitle>
        <p className="text-gray-600 text-sm leading-relaxed text-justify">{dest.economicAnalysis}</p>
      </section>

      <section id="comparaciones">
        <SectionTitle>Comparaciones turísticas</SectionTitle>
        <ul className="space-y-3">
          {dest.tourismComparisons.map((t, i) => (
            <li key={i} className="border border-gray-200 rounded-lg p-4 bg-white text-sm">
              <p className="font-semibold text-mexico-secondary mb-1">vs. {t.versus}</p>
              <p className="text-gray-600">{t.insight}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="vibe">
        <SectionTitle>Ambiente</SectionTitle>
        <p className="text-gray-800 font-medium">{dest.vibe}</p>
        {dest.vibeNotes ? <p className="text-gray-600 text-sm mt-2">{dest.vibeNotes}</p> : null}
      </section>

      <section id="clima">
        <SectionTitle>Clima y estacionalidad</SectionTitle>
        <p className="text-gray-600 text-sm mb-2">{dest.climateSummary}</p>
        <p className="text-gray-700 text-sm">
          <strong>Mejor época:</strong> {dest.bestTimeToVisit}
        </p>
        <p className="text-gray-500 text-xs mt-2">{dest.seasonalityNotes}</p>
      </section>

      <section id="llegada">
        <SectionTitle>Cómo llegar e infraestructura</SectionTitle>
        <p className="text-gray-600 text-sm mb-3">{dest.howToGetThere}</p>
        <p className="text-gray-600 text-sm">{dest.infrastructureAndAccess}</p>
        <p className="text-gray-500 text-xs mt-2">
          <strong>Accesibilidad:</strong> {dest.accessibilityNotes}
        </p>
      </section>

      <section id="experiencias">
        <SectionTitle>Experiencias firma y alrededores</SectionTitle>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mb-4">
          {dest.signatureExperiences.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
        <p className="text-sm font-medium text-gray-700 mb-1">Destacados</p>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mb-3">
          {dest.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
        <p className="text-sm font-medium text-gray-700 mb-1">Cerca de</p>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          {dest.nearbyAttractions.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="pros">
        <section>
          <SectionTitle>Fortalezas</SectionTitle>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {dest.pros.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>
        <section>
          <SectionTitle>Consideraciones</SectionTitle>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {dest.cons.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      </div>

      <section id="faq">
        <SectionTitle>Preguntas frecuentes</SectionTitle>
        <div className="space-y-2">
          {dest.faq.map((f, i) => (
            <details key={i} className="group border border-gray-200 rounded-lg bg-white">
              <summary className="cursor-pointer px-4 py-3 font-medium text-gray-800 list-none flex justify-between items-center after:content-['+'] after:text-mexico-primary group-open:after:content-['−']">
                {f.question}
              </summary>
              <p className="px-4 pb-3 text-sm text-gray-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>Enlaces útiles</SectionTitle>
        <ul className="space-y-2">
          {dest.externalLinks.map((l, i) => (
            <li key={i}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-mexico-primary hover:underline text-sm"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="hoteles">
        <SectionTitle>Hoteles y hospedaje (referencia)</SectionTitle>
        {showHotelDisclaimer && (
          <p className="text-xs text-gray-500 mb-4 bg-amber-50 border border-amber-100 rounded-lg p-3">
            Los enlaces son informativos y abren sitios de reserva o búsqueda externos. México Explorer no garantiza
            precios, disponibilidad ni condiciones. No somos intermediarios de reservas salvo que se indique lo
            contrario en Acerca del proyecto.
          </p>
        )}
        <div className="space-y-3">
          {dest.recommendedHotels.map((h, i) => (
            <details key={i} className="border border-gray-200 rounded-xl bg-white overflow-hidden">
              <summary className="cursor-pointer px-4 py-3 font-medium text-gray-800 bg-gray-50 hover:bg-gray-100 flex flex-wrap justify-between gap-2 items-center list-none">
                <span>
                  {h.name}
                  {h.stars != null && <span className="text-amber-600 ml-2">{"★".repeat(h.stars)}</span>}
                </span>
                {h.priceTier != null && (
                  <span className="text-xs text-gray-500">Nivel precio: {h.priceTier}/5</span>
                )}
              </summary>
              <div className="px-4 py-3 text-sm text-gray-600 space-y-2">
                {h.area && <p className="text-xs text-gray-500">Zona: {h.area}</p>}
                {h.notes && <p>{h.notes}</p>}
                <a
                  href={h.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-mexico-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Buscar / reservar
                </a>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="resena">
        <SectionTitle>Reseña de viajero</SectionTitle>
        <blockquote className="italic text-gray-600 bg-gray-50 p-4 rounded-r-lg border-l-2 border-gray-300">
          &ldquo;{dest.review}&rdquo;
          <footer className="text-right text-xs font-bold mt-2 text-gray-400">— {dest.reviewer}</footer>
        </blockquote>
      </section>

      <section>
        <SectionTitle>Tips de viajero</SectionTitle>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
          {dest.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {dest.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {dest.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded-full bg-mexico-secondary/10 text-mexico-secondary">
              #{t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
