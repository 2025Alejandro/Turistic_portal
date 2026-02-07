import destinationsData from "./data/destinations.json";
import type { Destination } from "./types/destination";

export const destinations: Destination[] = destinationsData as Destination[];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByCategory(category: string): Destination[] {
  return destinations.filter((d) => d.category === category);
}

export function getCategories(): string[] {
  return [...new Set(destinations.map((d) => d.category))];
}

export function getRelatedDestinations(dest: Destination, limit = 3): Destination[] {
  return destinations
    .filter((d) => d.id !== dest.id && d.category === dest.category)
    .slice(0, limit);
}
