"use client"

import Link  from "next/link"
import Image from "next/image"
import { ArrowUpRight, Play, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Tool, Games } from "@/types"

const FALLBACK_ICONS: Record<string, string> = {
  "pdf-merger":         "fa-solid fa-file-pdf",
  "pdf-reader":         "fa-solid fa-book-open",
  "pdf-splitter":       "fa-solid fa-scissors",
  "compiler-js":        "fa-brands fa-js",
  "cine-bot":           "fa-solid fa-clapperboard",
  "chat-bot":           "fa-solid fa-robot",
  "algorithm-inventory": "fa-solid fa-microchip",
  "unit-converter":     "fa-solid fa-right-left",
  "tetris":             "fa-solid fa-cubes",
  "aim-lab":            "fa-solid fa-crosshairs",
  "chess":              "fa-solid fa-chess-knight",
  "wordle":             "fa-solid fa-spell-check",
  "memory":             "fa-solid fa-brain",
}

const ACCENT_PALETTES = [
  "from-lime-400/20 via-emerald-500/10 to-transparent",
  "from-cyan-400/20 via-sky-500/10 to-transparent",
  "from-violet-400/20 via-fuchsia-500/10 to-transparent",
  "from-amber-400/20 via-orange-500/10 to-transparent",
  "from-rose-400/20 via-pink-500/10 to-transparent",
]

interface HomeArcadeCardProps {
  kind:        "tool" | "game"
  item:        Tool | Games
  index?:      number
  compact?:    boolean
  showFeatured?: boolean
}

export default function HomeArcadeCard({
  kind,
  item,
  index = 0,
  compact = false,
  showFeatured = true,
}: HomeArcadeCardProps) {
  const href      = kind === "game" ? `/games/${item.slug}` : `/tools/${item.slug}`
  const category  = kind === "game" ? (item as Games).genre : (item as Tool).category
  const hasImage  = item.icon.endsWith(".png") || item.icon.endsWith(".svg")
  const faClass   = FALLBACK_ICONS[item.slug] || (kind === "game" ? "fa-solid fa-gamepad" : "fa-solid fa-screwdriver-wrench")
  const gradient  = ACCENT_PALETTES[index % ACCENT_PALETTES.length]

  const content = (
    <div
      className={`cg-tile ${item.isLive ? "cg-tile-live" : "cg-tile-soon"} ${compact ? "cg-tile-compact" : ""}`}
    >
      {/* Visual thumbnail stage */}
      <div className={`cg-tile-stage bg-gradient-to-br ${gradient}`}>
        <div className="cg-tile-badges">
          {showFeatured && item.isFeatured && (
            <Badge variant="brand" className="px-2 py-0.5 text-[9px]">
              <Sparkles className="h-2.5 w-2.5" /> Featured
            </Badge>
          )}
          <Badge variant={item.isLive ? "live" : "soon"} className="px-2 py-0.5 text-[9px] ml-auto">
            {item.isLive ? "LIVE" : "SOON"}
          </Badge>
        </div>

        <div className="cg-tile-icon-wrap">
          {hasImage ? (
            <Image
              src={`/icons/${item.icon}`}
              alt={item.name}
              width={compact ? 56 : 72}
              height={compact ? 56 : 72}
              className="cg-tile-img"
              unoptimized
            />
          ) : (
            <span className="cg-tile-fa" aria-hidden="true">
              <i className={faClass} />
            </span>
          )}
        </div>

        {item.isLive && (
          <div className="cg-tile-hover-cta" aria-hidden="true">
            {kind === "game" ? <Play className="h-3.5 w-3.5 fill-current" /> : <ArrowUpRight className="h-3.5 w-3.5" />}
            <span>{kind === "game" ? "Play Now" : "Open Tool"}</span>
          </div>
        )}
      </div>

      {/* Metadata footer */}
      <div className="cg-tile-meta">
        <div className="cg-tile-title-row">
          <h3 className="cg-tile-title">{item.name}</h3>
          <span className="cg-tile-cat">{category}</span>
        </div>
        {!compact && <p className="cg-tile-desc">{item.description}</p>}
      </div>
    </div>
  )

  if (item.isLive) {
    return (
      <Link href={href} className="cg-tile-link">
        {content}
      </Link>
    )
  }

  return content
}
