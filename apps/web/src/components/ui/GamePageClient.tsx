"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { Maximize2, X } from "lucide-react"
import Recommended from "./Recommened"
import { Badge }  from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getFallbackIconClass } from "@/lib/icons"
import type { Games } from "@/types"

interface Props {
  game:        Games
  recommended: Games[]
}

export default function GamePageClient({ game, recommended }: Props) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [imgFailed, setImgFailed]       = useState(false)

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setIsFullscreen(false)
  }, [])

  useEffect(() => {
    document.addEventListener("keydown", handleKey)
    return () => document.removeEventListener("keydown", handleKey)
  }, [handleKey])

  useEffect(() => {
    const sidebar   = document.querySelector(".app-sidebar")    as HTMLElement | null
    const mobileBar = document.querySelector(".app-mobile-bar") as HTMLElement | null
    const footer    = document.querySelector(".footer")         as HTMLElement | null

    if (isFullscreen) {
      if (sidebar)   sidebar.style.display = "none"
      if (mobileBar) mobileBar.style.display = "none"
      if (footer)    footer.style.display = "none"
      document.body.style.overflow = "hidden"
    } else {
      if (sidebar)   sidebar.style.display = ""
      if (mobileBar) mobileBar.style.display = ""
      if (footer)    footer.style.display = ""
      document.body.style.overflow = ""
    }

    return () => {
      if (sidebar)   sidebar.style.display = ""
      if (mobileBar) mobileBar.style.display = ""
      if (footer)    footer.style.display = ""
      document.body.style.overflow = ""
    }
  }, [isFullscreen])

  const hasImage = !imgFailed && (game.icon.endsWith(".png") || game.icon.endsWith(".svg"))
  const faqs     = Array.isArray(game.faq) ? game.faq : []

  return (
    <div className="game-page">
      {/* LEFT — main embed + info */}
      <div className="game-page-main flex flex-col gap-5">
        <div className={`iframe-wrap ${isFullscreen ? "is-fullscreen" : ""}`}>
          {isFullscreen && (
            <div className="tool-fullscreen-bar">
              <span className="tool-fullscreen-name">{game.name}</span>
              <button
                type="button"
                className="tool-fullscreen-exit"
                onClick={() => setIsFullscreen(false)}
                aria-label="Exit fullscreen"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          <iframe
            src={game.url}
            className="game-iframe"
            title={game.name}
            allow="autoplay"
          />
        </div>

        {/* Game info bar */}
        <div className="game-page-header cg-goldbar-surface">
          <div className="game-page-icon">
            {hasImage ? (
              <Image
                src={`/icons/${game.icon}`}
                alt={game.name}
                width={48}
                height={48}
                className="rounded-xl object-cover"
                onError={() => setImgFailed(true)}
                unoptimized
              />
            ) : (
              <i
                className={`${getFallbackIconClass(game.slug, "game")} text-[#C1FF72] text-xl`}
                aria-hidden="true"
              />
            )}
          </div>
          <div className="game-page-holder">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <h1 className="game-page-title">{game.name}</h1>
              <Badge variant="brand">{game.genre}</Badge>
              <Badge variant="live">LIVE</Badge>
            </div>
            <p className="game-page-desc">{game.longDescription || game.description}</p>
          </div>
          <div className="game-page-actions">
            <Button variant="brand" size="md" onClick={() => setIsFullscreen(true)}>
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Fullscreen</span>
            </Button>
          </div>
        </div>

        {/* Dynamic API metadata: devices, controls & FAQs */}
        {(game.devices || game.controls) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {game.devices && (
              <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#C1FF72] mb-1.5">
                  Supported Devices
                </p>
                <p className="text-sm text-white/80 leading-relaxed">{game.devices}</p>
              </div>
            )}
            {game.controls && (
              <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#C1FF72] mb-1.5">
                  Controls
                </p>
                <p className="text-sm text-white/80 leading-relaxed">{game.controls}</p>
              </div>
            )}
          </div>
        )}

        {faqs.length > 0 && (
          <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white">Game Guide &amp; FAQ</h2>
            <div className="flex flex-col gap-3">
              {faqs.map((item, idx) => (
                <div key={idx} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-white mb-1">{item.q}</p>
                  <p className="text-sm text-white/65 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT — sidebar */}
      <aside className="game-page-sidebar">
        <h2 className="sidebar-title">More Live Games</h2>
        <Recommended recommended={recommended} isTool={false} />
      </aside>
    </div>
  )
}
