const FALLBACK_ICONS: Record<string, string> = {
  "pdf-merger":          "fa-solid fa-file-pdf",
  "pdf-reader":          "fa-solid fa-book-open",
  "pdf-splitter":        "fa-solid fa-scissors",
  "compiler-js":         "fa-brands fa-js",
  "cine-bot":            "fa-solid fa-clapperboard",
  "chat-bot":            "fa-solid fa-robot",
  "algorithm-inventory": "fa-solid fa-microchip",
  "unit-converter":      "fa-solid fa-right-left",
  "vision-pong":         "fa-solid fa-table-tennis-paddle-ball",
  "tetris":              "fa-solid fa-cubes",
  "aim-lab":             "fa-solid fa-crosshairs",
  "chess":               "fa-solid fa-chess-knight",
  "wordle":              "fa-solid fa-spell-check",
  "memory":              "fa-solid fa-brain",
}

/** Resolve a Font Awesome icon class for tools/games without image icons. */
export function getFallbackIconClass(slug: string, kind: "tool" | "game"): string {
  return (
    FALLBACK_ICONS[slug] ||
    (kind === "game" ? "fa-solid fa-gamepad" : "fa-solid fa-screwdriver-wrench")
  )
}
