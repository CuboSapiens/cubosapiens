"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"

interface SidebarCounts {
  featuredGames: number
  featuredTools: number
  pdfTools:      number
  allGames:      number
  allTools:      number
  aiTools:       number
  blogs:         number
}

export default function HomeSidebarRail({ counts }: { counts: SidebarCounts }) {
  const navItems = [
    { href: "#spotlight",      icon: "fa-solid fa-house",               label: "Home",           count: null },
    { href: "#featured-games", icon: "fa-solid fa-gamepad",             label: "Featured Games", count: counts.featuredGames },
    { href: "#featured-tools", icon: "fa-solid fa-star",                label: "Featured Tools", count: counts.featuredTools },
    { href: "#pdf-tools",      icon: "fa-solid fa-file-pdf",            label: "PDF Studio",     count: counts.pdfTools },
    { href: "#explore",        icon: "fa-solid fa-compass",             label: "Browse All",     count: counts.allTools + counts.allGames },
    { href: "#guides",         icon: "fa-solid fa-newspaper",           label: "Guides & Blog",  count: counts.blogs },
  ]

  const quickRoutes = [
    { href: "/games", icon: "fa-solid fa-trophy",             label: "All Games" },
    { href: "/tools", icon: "fa-solid fa-screwdriver-wrench", label: "All Tools" },
    { href: "/ai",    icon: "fa-solid fa-robot",              label: "AI Hub"    },
    { href: "/blog",  icon: "fa-solid fa-book-open",          label: "Blog"      },
  ]

  return (
    <aside className="cg-sidebar" aria-label="Homepage sections">
      <div className="cg-sidebar-inner">
        <div className="cg-sidebar-group">
          <p className="cg-sidebar-heading">Discover</p>
          <nav className="cg-sidebar-nav">
            {navItems.map(item => (
              <a key={item.href} href={item.href} className="cg-sidebar-link">
                <span className="cg-sidebar-link-left">
                  <i className={item.icon} aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.count !== null && (
                  <Badge variant="default" className="px-1.5 py-0 text-[9px]">
                    {item.count}
                  </Badge>
                )}
              </a>
            ))}
          </nav>
        </div>

        <div className="cg-sidebar-divider" />

        <div className="cg-sidebar-group">
          <p className="cg-sidebar-heading">Directories</p>
          <div className="cg-sidebar-nav">
            {quickRoutes.map(route => (
              <Link key={route.href} href={route.href} className="cg-sidebar-link">
                <span className="cg-sidebar-link-left">
                  <i className={route.icon} aria-hidden="true" />
                  <span>{route.label}</span>
                </span>
                <i className="fa-solid fa-chevron-right text-[10px] text-white/30" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
