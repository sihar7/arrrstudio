// Urutan bagian halaman = urutan menu. "studio" = hero.
export const sections = ["studio", "work", "team", "craft", "contact"] as const;
export type SectionId = (typeof sections)[number];
