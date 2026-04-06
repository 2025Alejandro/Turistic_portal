import { z } from "zod";

const hotelPickSchema = z.object({
  name: z.string().min(1),
  bookingUrl: z.string().url().refine((u) => u.startsWith("https://"), "Debe ser https"),
  priceTier: z.number().int().min(1).max(5).optional(),
  stars: z.number().min(1).max(5).optional(),
  area: z.string().optional(),
  notes: z.string().optional(),
});

const keyCharacteristicSchema = z.object({
  label: z.string().min(1),
  value: z.string().optional(),
  detail: z.string().optional(),
});

const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const externalLinkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url().refine((u) => u.startsWith("https://"), "Debe ser https"),
});

const tourismComparisonSchema = z.object({
  versus: z.string().min(1),
  insight: z.string().min(1),
});

const macroRegionSchema = z.enum(["Norte", "Centro", "Sur", "Pacífico", "Caribe y Golfo"]);

export const rawDestinationSchema = z.object({
  id: z.number().int().positive(),
  slug: z.string().min(1),
  name: z.string().min(1),
  location: z.string().min(1),
  region: z.string().min(1),
  macroRegion: macroRegionSchema,
  category: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
  description: z.string().min(1),
  funFact: z.string().min(1),
  cost: z.enum(["Bajo", "Medio", "Alto"]),
  costLevel: z.number().int().min(1).max(3),
  days: z.number().int().min(1),
  rating: z.number().min(0).max(5),
  popularity: z.number().min(0).max(100),
  tips: z.array(z.string()).min(1),
  review: z.string().min(1),
  reviewer: z.string().min(1),
  icon: z.string().min(1),
  touristInterestIndex: z.number().int().min(0).max(100),
  bestTimeToVisit: z.string().min(1),
  climateSummary: z.string().min(1),
  howToGetThere: z.string().min(1),
  nearbyAttractions: z.array(z.string()),
  highlights: z.array(z.string()).min(1),
  faq: z.array(faqSchema),
  externalLinks: z.array(externalLinkSchema),
  tags: z.array(z.string()),
  keyCharacteristics: z.array(keyCharacteristicSchema).min(3),
  recommendedHotels: z.array(hotelPickSchema).min(5),
  estimatedBudgetRange: z.object({
    min: z.number().nonnegative(),
    max: z.number().nonnegative(),
  }),
  typicalTripDaysSuggested: z.number().int().min(1),
  identityAndCharacter: z.string(),
  touristDifferentiation: z.string(),
  pros: z.array(z.string()).min(1),
  cons: z.array(z.string()).min(1),
  signatureExperiences: z.array(z.string()).min(1),
  seasonalityNotes: z.string(),
  infrastructureAndAccess: z.string(),
  accessibilityNotes: z.string(),
  crowdingLevel: z.enum(["bajo", "medio", "alto"]),
  idealTravelerProfile: z.string().min(1),
  economicAnalysis: z.string().min(20),
  tourismComparisons: z.array(tourismComparisonSchema).min(2),
  vibe: z.string().min(1),
  vibeNotes: z.string(),
});

export const destinationsArraySchema = z.array(rawDestinationSchema).min(1);

export function parseDestinationsJson(data: unknown) {
  return destinationsArraySchema.parse(data);
}
