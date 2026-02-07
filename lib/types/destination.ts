export type Destination = {
  id: number;
  slug: string;
  name: string;
  location: string;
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
