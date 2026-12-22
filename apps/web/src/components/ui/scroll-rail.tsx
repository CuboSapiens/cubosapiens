"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScrollRailProps {
  children:   React.ReactNode
  className?: string
  itemWidth?: number
  ariaLabel?: string
}

export function ScrollRail({
  children,
  className,
  itemWidth = 260,
  ariaLabel = "Scrollable row",
}: ScrollRailProps) {
  const trackRef                    = React.useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev]       = React.useState(false)
  const [canNext, setCanNext]       = React.useState(false)

  const syncButtons = React.useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  React.useEffect(() => {
    syncButtons()
    window.addEventListener("resize", syncButtons, { passive: true })
    return () => window.removeEventListener("resize", syncButtons)
  }, [syncButtons])

  function scrollByDir(direction: -1 | 1) {
    const el = trackRef.current
    if (!el) return
    const delta = Math.max(itemWidth * 2, Math.floor(el.clientWidth * 0.72)) * direction
    el.scrollBy({ left: delta, behavior: "smooth" })
  }

  return (
    <div className={cn("cg-rail-wrap", className)}>
      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          className="cg-rail-arrow cg-rail-arrow-left"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        onScroll={syncButtons}
        className="cg-rail-track"
      >
        {children}
      </div>

      {canNext && (
        <button
          type="button"
          onClick={() => scrollByDir(1)}
          className="cg-rail-arrow cg-rail-arrow-right"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
