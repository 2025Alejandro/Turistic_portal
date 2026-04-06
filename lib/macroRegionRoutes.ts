import type { MacroRegion } from "./types/destination";

/** Slugs URL para rutas `/informe/zonas/[slug]`. */
export const MACRO_REGION_SLUGS = ["norte", "centro", "sur", "pacifico", "caribe-y-golfo"] as const;

export type MacroRegionSlug = (typeof MACRO_REGION_SLUGS)[number];

const labelToSlug: Record<MacroRegion, MacroRegionSlug> = {
  Norte: "norte",
  Centro: "centro",
  Sur: "sur",
  Pacífico: "pacifico",
  "Caribe y Golfo": "caribe-y-golfo",
};

const slugToLabel: Record<MacroRegionSlug, MacroRegion> = {
  norte: "Norte",
  centro: "Centro",
  sur: "Sur",
  pacifico: "Pacífico",
  "caribe-y-golfo": "Caribe y Golfo",
};

export function macroRegionToSlug(region: MacroRegion): MacroRegionSlug {
  return labelToSlug[region];
}

export function slugToMacroRegion(slug: string): MacroRegion | undefined {
  return slugToLabel[slug as MacroRegionSlug];
}

export function isMacroRegionSlug(s: string): s is MacroRegionSlug {
  return (MACRO_REGION_SLUGS as readonly string[]).includes(s);
}

export const MACRO_REGION_PAGE_LINKS: { slug: MacroRegionSlug; label: MacroRegion }[] = [
  { slug: "norte", label: "Norte" },
  { slug: "centro", label: "Centro" },
  { slug: "sur", label: "Sur" },
  { slug: "pacifico", label: "Pacífico" },
  { slug: "caribe-y-golfo", label: "Caribe y Golfo" },
];
