import type { Destination } from "./types/destination";

/** Veredicto comparativo basado en reglas declarativas (sin datos inventados). */
export function compareVerdict(dests: Destination[]): string[] {
  if (dests.length === 0) return ["Selecciona al menos un destino para comparar."];
  if (dests.length === 1) {
    return [
      `${dests[0].name} es un excelente punto de partida. Añade otro destino para ver diferencias de costo, clima y ritmo.`,
    ];
  }

  const lines: string[] = [];
  const byCost = [...dests].sort((a, b) => a.costLevel - b.costLevel);
  const cheapest = byCost[0];
  const priciest = byCost[byCost.length - 1];
  if (cheapest.slug !== priciest.slug) {
    lines.push(
      `Presupuesto relativo: ${cheapest.name} suele ser más económico (nivel ${cheapest.costLevel}) frente a ${priciest.name} (nivel ${priciest.costLevel}).`
    );
  }

  const byCrowd = [...dests].sort((a, b) => {
    const order = { bajo: 0, medio: 1, alto: 2 };
    return order[a.crowdingLevel] - order[b.crowdingLevel];
  });
  lines.push(
    `Masificación: ${byCrowd[0].name} tiende a ser más tranquilo (${byCrowd[0].crowdingLevel}) que ${byCrowd[byCrowd.length - 1].name} (${byCrowd[byCrowd.length - 1].crowdingLevel}).`
  );

  const byDays = [...dests].sort((a, b) => a.typicalTripDaysSuggested - b.typicalTripDaysSuggested);
  lines.push(
    `Estancia sugerida: menos días en ${byDays[0].name} (${byDays[0].typicalTripDaysSuggested} días típicos) vs. más tiempo en ${byDays[byDays.length - 1].name} (${byDays[byDays.length - 1].typicalTripDaysSuggested}).`
  );

  const bestRating = dests.reduce((a, b) => (a.rating >= b.rating ? a : b));
  lines.push(`Valoraciones: la puntuación más alta en datos editoriales es ${bestRating.name} (${bestRating.rating}/5).`);

  const macros = [...new Set(dests.map((d) => d.macroRegion))];
  if (macros.length > 1) {
    lines.push(
      `Macro regiones: cubres ${macros.length} zonas (${macros.join(", ")}); evalúa conexiones aéreas y tiempos de traslado.`
    );
  } else if (macros.length === 1) {
    lines.push(`Todas las opciones seleccionadas están en la macro región ${macros[0]}.`);
  }

  return lines;
}

export function dimensionRows(dest: Destination): { dimension: string; value: string }[] {
  return [
    { dimension: "Macro región", value: dest.macroRegion },
    { dimension: "Coste relativo", value: `${dest.cost} (nivel ${dest.costLevel})` },
    { dimension: "Clima / época", value: dest.climateSummary },
    { dimension: "Mejor época", value: dest.bestTimeToVisit },
    { dimension: "Acceso", value: dest.howToGetThere },
    { dimension: "Infraestructura", value: dest.infrastructureAndAccess },
    { dimension: "Masificación", value: dest.crowdingLevel },
    { dimension: "Perfil viajero", value: dest.idealTravelerProfile },
    { dimension: "Accesibilidad", value: dest.accessibilityNotes },
  ];
}
