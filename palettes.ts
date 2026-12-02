// Light colour palettes. "editorial" is the default and uses the base values in globals.css;
// the others override them via <html data-palette="...">. Dark mode has its own single palette.
export const palettes = [
  { id: "editorial", name: "Warm Editorial", swatch: ["#f7f5f0", "#426b56", "#9a5640"] },
  { id: "navy", name: "Midnight Navy", swatch: ["#f5f6f9", "#1f3a63", "#8a6424"] },
  { id: "burgundy", name: "Burgundy Ivory", swatch: ["#faf7f5", "#7a2836", "#8a5a2b"] },
  { id: "teal", name: "Coastal Teal", swatch: ["#f3f7f7", "#1b5e66", "#a4512f"] },
  { id: "graphite", name: "Graphite & Gold", swatch: ["#f6f6f4", "#2b2b2b", "#86672f"] },
] as const

export type PaletteId = (typeof palettes)[number]["id"]

export const DEFAULT_PALETTE: PaletteId = "editorial"
export const PALETTE_STORAGE_KEY = "portfolio-palette"

const ids = palettes.map((p) => p.id)

export function isPaletteId(value: unknown): value is PaletteId {
  return typeof value === "string" && (ids as string[]).includes(value)
}

/** Runs before first paint so a saved palette never flashes the default colours. */
export const paletteInitScript = `(function(){try{var p=localStorage.getItem(${JSON.stringify(
  PALETTE_STORAGE_KEY,
)});if(p&&${JSON.stringify(ids)}.indexOf(p)>-1&&p!==${JSON.stringify(
  DEFAULT_PALETTE,
)}){document.documentElement.setAttribute("data-palette",p)}}catch(e){}})()`
