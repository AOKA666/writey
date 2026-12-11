/** Handwriting specimen catalogue. Faces are SIL OFL 1.1 unless noted. Reserved Font Names use product aliases; Apache 2.0 faces are labelled explicitly. */

export type ScriptSupport = "latin" | "devanagari" | "both";

export type LicenceLabel = "SIL OFL 1.1" | "Apache License 2.0";

export type HandwritingStyle = {
  id: string;
  name: string;
  fontFamily: string;
  script: ScriptSupport;
  plan: "free" | "pro";
  licenceLabel: LicenceLabel;
};

export const HANDWRITING_STYLES: HandwritingStyle[] = [
  {
    id: "oxford-cursive",
    name: "Oxford Cursive",
    fontFamily: "Caveat, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "drafting-script",
    name: "Drafting Script",
    fontFamily: "Patrick Hand, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "margin-flower",
    name: "Margin Flower",
    fontFamily: "Indie Flower, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "window-light",
    name: "Window Light",
    fontFamily: "Shadows Into Light, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "sketch-notes",
    name: "Sketch Notes",
    fontFamily: "Architects Daughter, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "grace-ink",
    name: "Grace Ink",
    fontFamily: "Covered By Your Grace, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "kavya-devanagari",
    name: "Kavya Devanagari",
    fontFamily: "Kalam, cursive",
    script: "devanagari",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "patra-devanagari",
    name: "Patra Devanagari",
    fontFamily: "Dekko, cursive",
    script: "devanagari",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "baithak-cursive",
    name: "Baithak Cursive",
    fontFamily: "Tillana, cursive",
    script: "both",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "sunday-notes",
    name: "Sunday Notes",
    fontFamily: "Gloria Hallelujah, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "studio-print",
    name: "Studio Print",
    fontFamily: "Shantell Sans, cursive",
    script: "latin",
    plan: "free",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "journal-scrawl",
    name: "Journal Scrawl",
    fontFamily: "Reenie Beanie, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "blue-letter",
    name: "Blue Letter",
    fontFamily: "Nothing You Could Do, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "campus-cursive",
    name: "Campus Cursive",
    fontFamily: "Cedarville Cursive, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "looseleaf-ink",
    name: "Looseleaf Ink",
    fontFamily: "Zeyada, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "morning-script",
    name: "Morning Script",
    fontFamily: "La Belle Aurore, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "copper-flourish",
    name: "Copper Flourish",
    fontFamily: "Sacramento, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "velvet-signature",
    name: "Velvet Signature",
    fontFamily: "Allura, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "marker-notes",
    name: "Marker Notes",
    fontFamily: "Rock Salt, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "Apache License 2.0",
  },
  {
    id: "studio-loop",
    name: "Studio Loop",
    fontFamily: "Dancing Script, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "orchard-script",
    name: "Orchard Script",
    fontFamily: "Homemade Apple, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "Apache License 2.0",
  },
  {
    id: "mela-script",
    name: "Mela Script",
    fontFamily: "Amita, cursive",
    script: "devanagari",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
  {
    id: "oxford-brush",
    name: "Oxford Brush",
    fontFamily: "Caveat Brush, cursive",
    script: "latin",
    plan: "pro",
    licenceLabel: "SIL OFL 1.1",
  },
];

export const FREE_STYLE_COUNT = HANDWRITING_STYLES.filter((s) => s.plan === "free").length;
export const TOTAL_STYLE_COUNT = HANDWRITING_STYLES.length;
export const FREE_LATIN_COUNT = HANDWRITING_STYLES.filter((s) => s.plan === "free" && s.script === "latin").length;
export const FREE_DEVANAGARI_COUNT = HANDWRITING_STYLES.filter((s) => s.plan === "free" && s.script === "devanagari").length;

export const DEVANAGARI_FONT = "Kalam, cursive";
export const LATIN_FALLBACK_FONT = "Caveat, cursive";

export type PaperType = "lined" | "blank" | "grid";
export type InkColorId = "blue" | "black" | "navy";

export const INK_COLORS: { id: InkColorId; label: string; value: string }[] = [
  { id: "blue", label: "Blue", value: "#1a3a8a" },
  { id: "black", label: "Black", value: "#1a1917" },
  { id: "navy", label: "Navy", value: "#173044" },
];

export type AestheticVariation = {
  tilt: number;
  ink_pressure: number;
  drift: number;
};

export const DEFAULT_VARIATION: AestheticVariation = {
  tilt: 0.45,
  ink_pressure: 0.5,
  drift: 0.4,
};

/** Fields that must never appear on aesthetic_variation or any API payload. */
export const FORBIDDEN_VARIATION_KEYS = [
  "error_rate",
  "anti_copy",
  "scan_shadow",
  "coffee_stain",
] as const;

export function styleForLanguage(
  language: "en" | "hi",
  preferredId?: string,
): HandwritingStyle {
  if (preferredId) {
    const found = HANDWRITING_STYLES.find((s) => s.id === preferredId);
    if (found) return found;
  }
  return language === "hi"
    ? HANDWRITING_STYLES.find((s) => s.id === "kavya-devanagari")!
    : HANDWRITING_STYLES.find((s) => s.id === "oxford-cursive")!;
}
