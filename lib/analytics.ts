import type { Destination } from "./types/destination";

/** Agregados puros para visualización; sin efectos secundarios. */

export function countByCategory(destinations: Destination[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const d of destinations) {
    out[d.category] = (out[d.category] ?? 0) + 1;
  }
  return out;
}

export function countByRegion(destinations: Destination[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const d of destinations) {
    out[d.region] = (out[d.region] ?? 0) + 1;
  }
  return out;
}

export function averagePopularityByRegion(destinations: Destination[]): { region: string; avg: number }[] {
  const sums: Record<string, { sum: number; n: number }> = {};
  for (const d of destinations) {
    if (!sums[d.region]) sums[d.region] = { sum: 0, n: 0 };
    sums[d.region].sum += d.popularity;
    sums[d.region].n += 1;
  }
  return Object.entries(sums)
    .map(([region, { sum, n }]) => ({ region, avg: Math.round((sum / n) * 10) / 10 }))
    .sort((a, b) => b.avg - a.avg);
}

export function topByPopularity(destinations: Destination[], n = 10): Destination[] {
  return [...destinations].sort((a, b) => b.popularity - a.popularity).slice(0, n);
}

export function costLevelDistribution(destinations: Destination[]): { level: number; count: number }[] {
  const m: Record<number, number> = { 1: 0, 2: 0, 3: 0 };
  for (const d of destinations) {
    m[d.costLevel] = (m[d.costLevel] ?? 0) + 1;
  }
  return [1, 2, 3].map((level) => ({ level, count: m[level] ?? 0 }));
}

export function countByMacroRegion(destinations: Destination[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const d of destinations) {
    out[d.macroRegion] = (out[d.macroRegion] ?? 0) + 1;
  }
  return out;
}

/** Distribución de nivel de costo (1–3) por macro región. */
export function costDistributionByMacroRegion(
  destinations: Destination[]
): { macroRegion: string; level1: number; level2: number; level3: number }[] {
  const map = new Map<string, { 1: number; 2: number; 3: number }>();
  for (const d of destinations) {
    if (!map.has(d.macroRegion)) map.set(d.macroRegion, { 1: 0, 2: 0, 3: 0 });
    const row = map.get(d.macroRegion)!;
    row[d.costLevel as 1 | 2 | 3] += 1;
  }
  return [...map.entries()]
    .map(([macroRegion, c]) => ({
      macroRegion,
      level1: c[1],
      level2: c[2],
      level3: c[3],
    }))
    .sort((a, b) => a.macroRegion.localeCompare(b.macroRegion, "es"));
}

/** Alias del plan: ranking por índice de interés turístico editorial. */
export function topByScore(destinations: Destination[], n = 10): Destination[] {
  return [...destinations].sort((a, b) => b.touristInterestIndex - a.touristInterestIndex).slice(0, n);
}

export function radarProfileAverages(destinations: Destination[]): {
  popularity: number;
  rating: number;
  interest: number;
} {
  if (destinations.length === 0) return { popularity: 0, rating: 0, interest: 0 };
  let p = 0,
    r = 0,
    i = 0;
  for (const d of destinations) {
    p += d.popularity;
    r += d.rating;
    i += d.touristInterestIndex;
  }
  const n = destinations.length;
  return {
    popularity: Math.round(p / n),
    rating: Math.round((r / n) * 10) / 10,
    interest: Math.round(i / n),
  };
}
