export type HotelPick = {
  name: string;
  bookingUrl: string;
  /** 1–5 escala editorial */
  priceTier?: number;
  stars?: number;
  area?: string;
  notes?: string;
};

export type KeyCharacteristic = {
  label: string;
  value?: string;
  detail?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ExternalLink = {
  label: string;
  url: string;
};

export type TourismComparison = {
  versus: string;
  insight: string;
};

/** Zonas macro para informe y paneles (plan México 100). */
export type MacroRegion = "Norte" | "Centro" | "Sur" | "Pacífico" | "Caribe y Golfo";

export type Destination = {
  id: number;
  slug: string;
  name: string;
  location: string;
  region: string;
  macroRegion: MacroRegion;
  category: string;
  lat: number;
  lng: number;
  description: string;
  funFact: string;
  cost: string;
  costLevel: number;
  days: number;
  rating: number;
  popularity: number;
  tips: string[];
  review: string;
  reviewer: string;
  icon: string;
  touristInterestIndex: number;
  bestTimeToVisit: string;
  climateSummary: string;
  howToGetThere: string;
  nearbyAttractions: string[];
  highlights: string[];
  faq: FaqItem[];
  externalLinks: ExternalLink[];
  tags: string[];
  keyCharacteristics: KeyCharacteristic[];
  recommendedHotels: HotelPick[];
  estimatedBudgetRange: { min: number; max: number };
  typicalTripDaysSuggested: number;
  identityAndCharacter: string;
  touristDifferentiation: string;
  pros: string[];
  cons: string[];
  signatureExperiences: string[];
  seasonalityNotes: string;
  infrastructureAndAccess: string;
  accessibilityNotes: string;
  crowdingLevel: "bajo" | "medio" | "alto";
  idealTravelerProfile: string;
  /** Análisis económico editorial (informe). */
  economicAnalysis: string;
  /** Comparaciones turísticas vs. otros referentes. */
  tourismComparisons: TourismComparison[];
  /** Etiqueta de ambiente. */
  vibe: string;
  /** Matiz del vibe en texto. */
  vibeNotes: string;
};

export const CATEGORY_SLUGS: Record<string, string> = {
  Playa: "playas",
  Ciudad: "ciudades",
  Arqueología: "arqueologia",
  Naturaleza: "naturaleza",
  "Pueblo Mágico": "pueblos-magicos",
};

export const CATEGORY_LABELS: Record<string, string> = {
  Playa: "Playas y Costa",
  Ciudad: "Ciudades Históricas",
  Arqueología: "Arqueología e Historia",
  Naturaleza: "Naturaleza y Aventura",
  "Pueblo Mágico": "Pueblos Mágicos",
};
