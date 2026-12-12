export const SPHERE_STYLES = [
  { id: "glass", label: "液态玻璃" },
  { id: "pearl", label: "珍珠" },
  { id: "jade", label: "羊脂白玉" },
  { id: "obsidian", label: "黑曜石" },
  { id: "titanium", label: "哑光钛" },
  { id: "mercury", label: "液态水银" },
] as const;

export const GLYPHS = [
  { id: "plus", label: "细线加号" },
  { id: "dots", label: "四点" },
  { id: "petals", label: "花瓣" },
  { id: "compass", label: "星芒" },
  { id: "none", label: "无" },
] as const;

export type SphereStyle = (typeof SPHERE_STYLES)[number]["id"];
export type GlyphId = (typeof GLYPHS)[number]["id"];

export function normalizeStyle(value: string | null | undefined): SphereStyle {
  if (
    value === "pearl" ||
    value === "obsidian" ||
    value === "jade" ||
    value === "titanium" ||
    value === "mercury"
  ) {
    return value;
  }
  return "glass";
}

export function defaultGlyph(style: string): GlyphId {
  if (style === "pearl") {
    return "dots";
  }
  if (style === "obsidian") {
    return "petals";
  }
  if (style === "jade") {
    return "petals";
  }
  if (style === "titanium" || style === "mercury") {
    return "compass";
  }
  return "plus";
}

export function normalizeGlyph(value: string | null | undefined): GlyphId | null {
  if (
    value === "plus" ||
    value === "dots" ||
    value === "petals" ||
    value === "compass" ||
    value === "none"
  ) {
    return value;
  }
  return null;
}

export function resolveGlyph(style: string, glyph: string | null | undefined): GlyphId {
  return normalizeGlyph(glyph) ?? defaultGlyph(normalizeStyle(style));
}
