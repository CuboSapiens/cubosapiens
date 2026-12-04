"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { Menu, Search, Share2, Star, X } from "lucide-react"
import AiAccessButton  from "@/components/ui/AIAccessButton"
import LocalTimeWidget from "@/components/LocalTimeWidget"
import { Badge }       from "@/components/ui/badge"
import { Input }       from "@/components/ui/input"
import type { Games, Tool } from "@/types"

interface AppSidebarProps {
  hasLiveAi: boolean
  tools:     Tool[]
  games:     Games[]
  blogCount: number
}

interface SearchSuggestion {
  name: string
  slug: string
  type: "tool" | "game"
}

export default function AppSidebar({
  hasLiveAi,
  tools,
  games,
  blogCount,
}: AppSidebarProps) {
  const pathname = usePathname() ?? ""
  const router   = useRouter()

  const [search, setSearch]         = useState("")
  const [stars, setStars]           = useState<number | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)
  const searchRef                   = useRef<HTMLInputElement>(null)

  const liveTools = useMemo(() => tools.filter(t => t.isLive), [tools])
  const liveGames = useMemo(() => games.filter(g => g.isLive), [games])
  const pdfCount  = useMemo(
    () => liveTools.filter(t => t.category.toLowerCase() === "pdf").length,
    [liveTools]
  )

  useEffect(() => {
    fetch("https://api.github.com/repos/CuboSapiens/cubosapiens", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count)
        }
      })
      .catch(() => {
        setStars(null)
      })
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [drawerOpen])

  const suggestions = useMemo<SearchSuggestion[]>(() => {
    const q = search.trim().toLowerCase()
    if (q.length < 2) return []

    const toolMatches = liveTools
      .filter(t => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
      .slice(0, 4)
      .map(t => ({ name: t.name, slug: t.slug, type: "tool" as const }))

    const gameMatches = liveGames
      .filter(g => g.name.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q))
      .slice(0, 4)
      .map(g => ({ name: g.name, slug: g.slug, type: "game" as const }))

    return [...gameMatches, ...toolMatches]
  }, [search, liveTools, liveGames])

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!search.trim()) return
    router.push(`/search?q=${encodeURIComponent(search.trim())}`)
    setSearch("")
    setDrawerOpen(false)
  }

  async function handleShare() {
    const shareData = {
      title: "CUBOSAPIENS",
      text:  "Free browser tools, games & AI — no signup needed!",
      url:   "https://cubosapiens.world",
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
      await navigator.clipboard.writeText(shareData.url)
      setCopiedShare(true)
      window.setTimeout(() => setCopiedShare(false), 2000)
    } catch {
      // User dismissed share sheet
    }
  }

  const primaryLinks = [
    { href: "/",      label: "Home",  icon: "fa-solid fa-house",              badge: null },
    { href: "/games", label: "Games", icon: "fa-solid fa-gamepad",            badge: liveGames.length },
    { href: "/tools", label: "Tools", icon: "fa-solid fa-screwdriver-wrench", badge: liveTools.length },
    { href: "/ai",    label: "AI",    icon: "fa-solid fa-robot",              badge: hasLiveAi ? "LIVE" : null },
    { href: "/blog",  label: "Blog",  icon: "fa-solid fa-newspaper",          badge: blogCount },
  ]

  const homeAnchors = [
    { href: "#featured-games", icon: "fa-solid fa-fire",      label: "Featured Games" },
    { href: "#featured-tools", icon: "fa-solid fa-star",      label: "Featured Tools" },
    { href: "#pdf-tools",      icon: "fa-solid fa-file-pdf",  label: "PDF Tools", count: pdfCount },
    { href: "#explore",        icon: "fa-solid fa-compass",   label: "Explore All" },
  ]

  const moreLinks = [
    { href: "/about",   label: "About",          icon: "fa-solid fa-circle-info" },
    { href: "/contact", label: "Contact",        icon: "fa-regular fa-circle-user" },
    { href: "/privacy", label: "Privacy Policy", icon: "fa-solid fa-user-shield" },
    { href: "/terms",   label: "Terms of Use",   icon: "fa-solid fa-file-contract" },
  ]

  const starLabel = stars !== null
    ? (stars < 1000 ? String(stars) : `${(stars / 1000).toFixed(1)}k`)
    : "GitHub"

  function renderSidebarBody(isMobile = false) {
    return (
      <>
        {/* Brand */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="app-sidebar-brand"
            onClick={() => setDrawerOpen(false)}
          >
            <Image
              src="/logo.webp"
              alt="CUBOSAPIENS"
              className="header-logo-icon"
              width={34}
              height={34}
              priority
              unoptimized
            />
            <span className="app-sidebar-logo-text">CUBOSAPIENS</span>
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation"
              className="app-mobile-icon-btn"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Local Time Widget cleanly docked in sidebar */}
        <LocalTimeWidget />

        {/* Unified Search */}
        <div className="app-sidebar-search-wrap">
          <form onSubmit={handleSearchSubmit}>
            <Input
              ref={isMobile ? undefined : searchRef}
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tools & games..."
              aria-label="Search tools and games"
              leftIcon={<Search className="h-3.5 w-3.5" />}
              rightSlot={
                search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="text-white/45 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null
              }
            />
          </form>

          {search.trim().length >= 2 && (
            <div className="app-sidebar-search-results">
              {suggestions.length === 0 ? (
                <p className="px-3 py-2.5 text-xs text-white/45">No live results found</p>
              ) : (
                suggestions.map(item => (
                  <Link
                    key={`${item.type}-${item.slug}`}
                    href={`/${item.type === "tool" ? "tools" : "games"}/${item.slug}`}
                    className="app-sidebar-search-item"
                    onClick={() => {
                      setSearch("")
                      setDrawerOpen(false)
                    }}
                  >
                    <span className="app-sidebar-search-name">{item.name}</span>
                    <span className="app-sidebar-search-type">{item.type}</span>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>

        {/* Primary Navigation */}
        <div className="app-sidebar-group">
          <p className="app-sidebar-heading">Navigate</p>
          <nav className="app-sidebar-nav" aria-label="Main navigation">
            {primaryLinks.map(link => {
              const isActive = link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`)

              if (link.href === "/ai") {
                return (
                  <AiAccessButton
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    icon={<i className={link.icon} aria-hidden="true" />}
                    className={`app-sidebar-link ${isActive ? "app-sidebar-link-active" : ""}`}
                    leftClassName="app-sidebar-link-left"
                    rightSlot={
                      hasLiveAi ? (
                        <Badge variant={isActive ? "brand" : "live"}>LIVE</Badge>
                      ) : null
                    }
                    hasLive={hasLiveAi}
                    onNavigate={() => setDrawerOpen(false)}
                  />
                )
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`app-sidebar-link ${isActive ? "app-sidebar-link-active" : ""}`}
                >
                  <span className="app-sidebar-link-left">
                    <i className={link.icon} aria-hidden="true" />
                    <span>{link.label}</span>
                  </span>
                  {link.badge !== null && (
                    <Badge variant={isActive ? "brand" : "default"}>
                      {link.badge}
                    </Badge>
                  )}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Quick-Jump Anchors on Home */}
        {pathname === "/" && (
          <>
            <div className="app-sidebar-divider" />
            <div className="app-sidebar-group">
              <p className="app-sidebar-heading">On Home</p>
              <nav className="app-sidebar-nav" aria-label="Homepage sections">
                {homeAnchors.map(anchor => (
                  <a
                    key={anchor.href}
                    href={anchor.href}
                    onClick={() => setDrawerOpen(false)}
                    className="app-sidebar-link"
                  >
                    <span className="app-sidebar-link-left">
                      <i className={anchor.icon} aria-hidden="true" />
                      <span>{anchor.label}</span>
                    </span>
                    {anchor.count !== undefined && (
                      <Badge variant="default">{anchor.count}</Badge>
                    )}
                  </a>
                ))}
              </nav>
            </div>
          </>
        )}

        <div className="app-sidebar-divider" />

        {/* More / Company Links */}
        <div className="app-sidebar-group">
          <p className="app-sidebar-heading">Platform</p>
          <nav className="app-sidebar-nav" aria-label="Platform links">
            {moreLinks.map(link => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`app-sidebar-link ${isActive ? "app-sidebar-link-active" : ""}`}
                >
                  <span className="app-sidebar-link-left">
                    <i className={link.icon} aria-hidden="true" />
                    <span>{link.label}</span>
                  </span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom Actions: GitHub Stars + Share */}
        <div className="app-sidebar-footer">
          <div className="app-sidebar-actions">
            <a
              href="https://github.com/CuboSapiens/cubosapiens"
              target="_blank"
              rel="noopener noreferrer"
              className="app-sidebar-action-btn"
            >
              <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
              <span>{starLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleShare}
              className="app-sidebar-action-btn"
              aria-label="Share website"
            >
              <Share2 className="h-3.5 w-3.5 text-[#C1FF72]" />
              <span>{copiedShare ? "Copied" : "Share"}</span>
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="app-sidebar" aria-label="Primary sidebar">
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile / Tablet Compact Top Bar (opens Drawer) */}
      <div className="app-mobile-bar">
        <Link href="/" className="app-sidebar-brand">
          <Image
            src="/logo.webp"
            alt="CUBOSAPIENS"
            className="header-logo-icon"
            width={32}
            height={32}
            priority
            unoptimized
          />
          <span className="app-sidebar-logo-text">CUBOSAPIENS</span>
        </Link>

        <div className="app-mobile-actions">
          <Link
            href="/search"
            aria-label="Search"
            className="app-mobile-icon-btn"
          >
            <Search className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="app-mobile-icon-btn"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="app-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="app-drawer-panel"
            onClick={e => e.stopPropagation()}
          >
            {renderSidebarBody(true)}
          </div>
        </div>
      )}
    </>
  )
}
