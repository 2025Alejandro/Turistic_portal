import type { Destination } from "./types/destination";

export type PlannerInput = {
  budgetDailyMin?: number;
  budgetDailyMax?: number;
  tripDays?: number;
  categories?: string[];
  regions?: string[];
  tags?: string[];
  excludeSlugs?: string[];
};

export type Recommendation = {
  slug: string;
  score: number;
  reasons: string[];
};

function midpoint(range: { min: number; max: number }) {
  return (range.min + range.max) / 2;
}

/** Motor de recomendación pura: solo usa campos del destino. */
export function recommendDestinations(
  all: Destination[],
  input: PlannerInput,
  limit = 8
): Recommendation[] {
  const excluded = new Set(input.excludeSlugs ?? []);
  const cats = input.categories?.length ? new Set(input.categories) : null;
  const regs = input.regions?.length ? new Set(input.regions) : null;
  const tagSet = input.tags?.length ? new Set(input.tags.map((t) => t.toLowerCase())) : null;

  const scored: Recommendation[] = [];

  for (const d of all) {
    if (excluded.has(d.slug)) continue;
    if (cats && !cats.has(d.category)) continue;
    if (regs && !regs.has(d.region)) continue;

    let score = 50;
    const reasons: string[] = [];

    if (tagSet) {
      const destTags = d.tags.map((t) => t.toLowerCase());
      const hits = destTags.filter((t) => tagSet.has(t)).length;
      if (hits > 0) {
        score += hits * 8;
        reasons.push(`Coincide con ${hits} preferencia(s) de etiquetas.`);
      }
    }

    const mid = midpoint(d.estimatedBudgetRange);
    if (input.budgetDailyMin != null && input.budgetDailyMax != null) {
      const userMid = (input.budgetDailyMin + input.budgetDailyMax) / 2;
      const diff = Math.abs(mid - userMid);
      const penalty = Math.min(40, diff / 150);
      score += 25 - penalty;
      if (mid >= input.budgetDailyMin && mid <= input.budgetDailyMax) {
        score += 15;
        reasons.push("Presupuesto diario estimado dentro de tu rango.");
      } else if (mid < input.budgetDailyMin) {
        reasons.push("Estimación de gasto diario por debajo de tu rango (puede ser muy ajustado al lujo buscado).");
      } else {
        reasons.push("Estimación de gasto diario por encima de tu rango; revisa hospedaje y temporada.");
      }
    }

    if (input.tripDays != null) {
      const delta = Math.abs(d.typicalTripDaysSuggested - input.tripDays);
      score += Math.max(0, 12 - delta * 3);
      if (delta <= 1) reasons.push("Duración sugerida del destino encaja con tus días disponibles.");
    }

    score += d.rating * 2;
    score += d.popularity * 0.08;

    if (reasons.length === 0) {
      reasons.push(`Popularidad ${d.popularity}/100 y categoría ${d.category}.`);
    }

    scored.push({ slug: d.slug, score: Math.round(score * 10) / 10, reasons });
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}
