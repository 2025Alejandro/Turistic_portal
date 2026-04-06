import type { Destination, KeyCharacteristic, HotelPick } from "./types/destination";

function sortKeyCharacteristics(items: KeyCharacteristic[]): KeyCharacteristic[] {
  return [...items].sort((a, b) => a.label.localeCompare(b.label, "es"));
}

function sortHotels(items: HotelPick[]): HotelPick[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name, "es"));
}

/** Establece orden canónico de listas; el resto del modelo ya viene validado por Zod. */
export function normalizeDestination(d: Destination): Destination {
  return {
    ...d,
    keyCharacteristics: sortKeyCharacteristics(d.keyCharacteristics),
    recommendedHotels: sortHotels(d.recommendedHotels),
    nearbyAttractions: [...d.nearbyAttractions],
    highlights: [...d.highlights],
    tips: [...d.tips],
    tags: [...d.tags],
    faq: d.faq.map((f) => ({ ...f })),
    externalLinks: d.externalLinks.map((l) => ({ ...l })),
    pros: [...d.pros],
    cons: [...d.cons],
    signatureExperiences: [...d.signatureExperiences],
    tourismComparisons: d.tourismComparisons.map((t) => ({ ...t })),
  };
}
