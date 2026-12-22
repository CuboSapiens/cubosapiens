"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const syncScroll = () => {
      setIsVisible(window.scrollY > 280)
    }

    const initTimer = window.setTimeout(syncScroll, 0)
    window.addEventListener("scroll", syncScroll, { passive: true })

    return () => {
      window.clearTimeout(initTimer)
      window.removeEventListener("scroll", syncScroll)
    }
  }, [])

  function scrollToTop() {
    window.scrollTo({
      top:      0,
      behavior: "smooth",
    })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to Top"
      title="Back to Top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-7 right-7 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C1FF72]/28 bg-[#0f130f]/85 text-[#C1FF72] backdrop-blur-xl shadow-[0_8px_20px_rgba(0,0,0,0.45)] cursor-pointer transition-all duration-300 ease-out hover:border-[#C1FF72]/60 hover:bg-[#C1FF72]/15 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1FF72]/60 ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-3 scale-95 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
