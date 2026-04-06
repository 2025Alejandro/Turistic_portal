import destinationsData from "./data/destinations.json";
import { normalizeDestination } from "./normalizeDestination";
import { parseDestinationsJson } from "./validateDestinations";
import type { Destination } from "./types/destination";

const validated = parseDestinationsJson(destinationsData);

export const destinations: Destination[] = validated.map((d) => normalizeDestination(d));

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByCategory(category: string): Destination[] {
  return destinations.filter((d) => d.category === category);
}

export function getCategories(): string[] {
  return [...new Set(destinations.map((d) => d.category))];
}

export function getRegions(): string[] {
  return [...new Set(destinations.map((d) => d.region))].sort((a, b) => a.localeCompare(b, "es"));
}

const MACRO_ORDER = ["Norte", "Centro", "Sur", "Pacífico", "Caribe y Golfo"] as const;

export function getMacroRegions(): string[] {
  const set = new Set(destinations.map((d) => d.macroRegion));
  return MACRO_ORDER.filter((m) => set.has(m));
}

export function getRelatedDestinations(dest: Destination, limit = 3): Destination[] {
  return destinations
    .filter((d) => d.id !== dest.id && d.category === dest.category)
    .slice(0, limit);
}
