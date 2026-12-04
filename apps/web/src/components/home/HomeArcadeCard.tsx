"use client"

import { useState } from "react"
import Link  from "next/link"
import Image from "next/image"
import { ArrowUpRight, Play, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getFallbackIconClass } from "@/lib/icons"
import type { Games, Tool } from "@/types"

interface HomeArcadeCardProps {
  kind:          "tool" | "game"
  item:          Tool | Games
  index?:        number
  compact?:      boolean
  showFeatured?: boolean
}

export default function HomeArcadeCard({
  kind,
  item,
  compact = false,
  showFeatured = true,
}: HomeArcadeCardProps) {
  const [imgFailed, setImgFailed] = useState(false)

  const href      = kind === "game" ? `/games/${item.slug}` : `/tools/${item.slug}`
  const hasImage  = !imgFailed && (item.icon.endsWith(".png") || item.icon.endsWith(".svg"))
  const faClass   = getFallbackIconClass(item.slug, kind)

  return (
    <Link
      href={href}
      className={`cg-flip-card ${compact ? "cg-flip-card-compact" : ""}`}
      aria-label={kind === "game" ? `Play ${item.name}` : `Open ${item.name}`}
    >
      <div className="cg-flip-inner">
        {/* ── FRONT FACE: Top 3/4 Square Logo + Bottom 1/4 Name ── */}
        <div className="cg-flip-face cg-flip-front cg-goldbar-surface">
          <div className="cg-front-logo-box">
            {showFeatured && item.isFeatured && (
              <div className="cg-front-badges">
                <Badge variant="brand" className="text-[9px]">
                  <Sparkles className="h-2.5 w-2.5" /> Featured
                </Badge>
              </div>
            )}

            {hasImage ? (
              <Image
                src={`/icons/${item.icon}`}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 50vw, 240px"
                className="cg-front-logo-img"
                onError={() => setImgFailed(true)}
                unoptimized
              />
            ) : (
              <div className="cg-front-fa-stage" aria-hidden="true">
                <i className={faClass} />
              </div>
            )}
          </div>

          <div className="cg-front-name-box">
            <h3 className="cg-front-title">{item.name}</h3>
          </div>
        </div>

        {/* ── BACK FACE: Top Half Description + Bottom Half Title & Slug Button ── */}
        <div className="cg-flip-face cg-flip-back cg-goldbar-surface">
          <div className="cg-back-top">
            <p className="cg-back-desc">{item.description}</p>
          </div>

          <div className="cg-back-bottom">
            <h3 className="cg-back-title">{item.name}</h3>

            <span className="cg-back-cta-pill" aria-hidden="true">
              {kind === "game" ? (
                <Play className="h-4 w-4 fill-current" />
              ) : (
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              )}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
