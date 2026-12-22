"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { Maximize2, X } from "lucide-react"
import Recommended from "./Recommened"
import { Badge }  from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getFallbackIconClass } from "@/lib/icons"
import type { Tool } from "@/types"

interface Props {
  tool:        Tool
  recommended: Tool[]
}

export default function ToolPageClient({ tool, recommended }: Props) {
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

  const hasImage = !imgFailed && (tool.icon.endsWith(".png") || tool.icon.endsWith(".svg"))
  const faqs     = Array.isArray(tool.faq) ? tool.faq : []

  return (
    <div className="tool-page">
      {/* LEFT — main embed + info */}
      <div className="tool-page-main flex flex-col gap-5">
        <div className={`iframe-wrap ${isFullscreen ? "is-fullscreen" : ""}`}>
          {isFullscreen && (
            <div className="tool-fullscreen-bar">
              <span className="tool-fullscreen-name">{tool.name}</span>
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
            src={tool.url}
            className="tool-iframe"
            title={tool.name}
            allow="geolocation; camera"
          />
        </div>

        {/* Tool Header Card */}
        <div className="tool-page-header cg-goldbar-surface">
          <div className="tool-page-icon">
            {hasImage ? (
              <Image
                src={`/icons/${tool.icon}`}
                alt={tool.name}
                width={48}
                height={48}
                className="rounded-xl object-cover"
                onError={() => setImgFailed(true)}
                unoptimized
              />
            ) : (
              <i
                className={`${getFallbackIconClass(tool.slug, "tool")} text-[#C1FF72] text-xl`}
                aria-hidden="true"
              />
            )}
          </div>
          <div className="tool-page-holder">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <h1 className="tool-page-title">{tool.name}</h1>
              <Badge variant="brand">{tool.category}</Badge>
              <Badge variant="live">LIVE</Badge>
            </div>
            <p className="tool-page-desc">{tool.longDescription || tool.description}</p>
          </div>
          <Button variant="brand" size="md" onClick={() => setIsFullscreen(true)}>
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Fullscreen</span>
          </Button>
        </div>

        {/* Dynamic API metadata: devices, controls & FAQs */}
        {(tool.devices || tool.controls) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tool.devices && (
              <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#C1FF72] mb-1.5">
                  Supported Devices
                </p>
                <p className="text-sm text-white/80 leading-relaxed">{tool.devices}</p>
              </div>
            )}
            {tool.controls && (
              <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#C1FF72] mb-1.5">
                  How to Use
                </p>
                <p className="text-sm text-white/80 leading-relaxed">{tool.controls}</p>
              </div>
            )}
          </div>
        )}

        {faqs.length > 0 && (
          <div className="cg-goldbar-surface relative overflow-hidden rounded-2xl p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white">Frequently Asked Questions</h2>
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
      <aside className="tool-page-sidebar">
        <h2 className="sidebar-title">More Live Tools</h2>
        <Recommended recommended={recommended} isTool={true} />
      </aside>
    </div>
  )
}
