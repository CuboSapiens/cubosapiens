"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Filter, Search, X } from "lucide-react"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Games, Tool } from "@/types"

interface Props {
  tools: Tool[]
  games: Games[]
}

type TabKey  = "all" | "games" | "tools" | "ai"
type SortKey = "featured" | "live" | "alpha"

export default function HomeExplorer({ tools, games }: Props) {
  const [tab, setTab]           = useState<TabKey>("all")
  const [category, setCategory] = useState<string>("all")
  const [sort, setSort]         = useState<SortKey>("featured")
  const [query, setQuery]       = useState("")

  const categories = useMemo(() => {
    const set = new Set<string>()
    if (tab === "games") {
      games.forEach(g => set.add(g.genre.toLowerCase()))
    } else if (tab === "tools") {
      tools.filter(t => t.category.toLowerCase() !== "ai").forEach(t => set.add(t.category.toLowerCase()))
    } else if (tab === "ai") {
      set.add("ai")
    } else {
      games.forEach(g => set.add(g.genre.toLowerCase()))
      tools.forEach(t => set.add(t.category.toLowerCase()))
    }
    return ["all", ...Array.from(set).sort()]
  }, [tab, tools, games])

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase()

    const combined: Array<{ kind: "game" | "tool"; item: Games | Tool; cat: string }> = []
    if (tab === "all" || tab === "games") {
      games.forEach(g => combined.push({ kind: "game", item: g, cat: g.genre.toLowerCase() }))
    }
    if (tab === "all" || tab === "tools") {
      tools
        .filter(t => t.category.toLowerCase() !== "ai")
        .forEach(t => combined.push({ kind: "tool", item: t, cat: t.category.toLowerCase() }))
    }
    if (tab === "all" || tab === "ai") {
      tools
        .filter(t => t.category.toLowerCase() === "ai")
        .forEach(t => combined.push({ kind: "tool", item: t, cat: "ai" }))
    }

    const filtered = combined.filter(entry => {
      if (category !== "all" && entry.cat !== category) return false
      if (!q) return true
      return (
        entry.item.name.toLowerCase().includes(q) ||
        entry.item.description.toLowerCase().includes(q) ||
        entry.cat.includes(q)
      )
    })

    return filtered.sort((a, b) => {
      if (sort === "alpha") return a.item.name.localeCompare(b.item.name)
      if (sort === "live") {
        if (a.item.isLive !== b.item.isLive) return a.item.isLive ? -1 : 1
        return a.item.name.localeCompare(b.item.name)
      }
      // featured first, then live, then order
      if (a.item.isFeatured !== b.item.isFeatured) return a.item.isFeatured ? -1 : 1
      if (a.item.isLive !== b.item.isLive) return a.item.isLive ? -1 : 1
      return (a.item.order ?? 99) - (b.item.order ?? 99)
    })
  }, [tab, category, sort, query, tools, games])

  function handleTabChange(next: string) {
    setTab(next as TabKey)
    setCategory("all")
  }

  return (
    <section id="explore" className="cg-section">
      <div className="cg-section-header">
        <div>
          <div className="cg-section-title-row">
            <span className="cg-section-icon">
              <i className="fa-solid fa-compass" aria-hidden="true" />
            </span>
            <h2 className="cg-section-title">Explore Everything</h2>
            <Badge variant="default">{entries.length}</Badge>
          </div>
          <p className="cg-section-sub">
            Filter across games, utilities, PDF tools, and AI apps in real time.
          </p>
        </div>

        <div className="cg-section-actions">
          <Link href="/games">
            <Button variant="outline" size="sm">All Games</Button>
          </Link>
          <Link href="/tools">
            <Button variant="outline" size="sm">All Tools</Button>
          </Link>
        </div>
      </div>

      {/* Prebuilt Tabs + Input + DropdownMenu + Select bar */}
      <div className="cg-explorer-bar">
        <Tabs value={tab} onValueChange={handleTabChange} className="w-auto">
          <TabsList>
            <TabsTrigger value="all">All ({tools.length + games.length})</TabsTrigger>
            <TabsTrigger value="games">Games ({games.length})</TabsTrigger>
            <TabsTrigger value="tools">
              Tools ({tools.filter(t => t.category.toLowerCase() !== "ai").length})
            </TabsTrigger>
            <TabsTrigger value="ai">
              AI ({tools.filter(t => t.category.toLowerCase() === "ai").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="cg-explorer-controls">
          <div className="w-full sm:w-64">
            <Input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Filter by name or keyword..."
              aria-label="Filter catalog"
              leftIcon={<Search className="h-3.5 w-3.5" />}
              rightSlot={
                query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear filter"
                    className="text-white/50 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null
              }
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Filter className="h-3.5 w-3.5 text-[#C1FF72]" />
              <span className="capitalize">
                {category === "all" ? "All Categories" : category}
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by category</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {categories.map(cat => (
                <DropdownMenuItem
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={category === cat ? "text-[#C1FF72] bg-[#C1FF72]/10 font-semibold" : ""}
                >
                  <span className="capitalize">{cat === "all" ? "All Categories" : cat}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Select value={sort} onValueChange={v => setSort(v as SortKey)}>
            <SelectTrigger aria-label="Sort items">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured" label="Featured First">Featured First</SelectItem>
              <SelectItem value="live" label="Live Only First">Live Only First</SelectItem>
              <SelectItem value="alpha" label="Title (A–Z)">Title (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {entries.length > 0 ? (
        <div className="cg-catalog-grid">
          {entries.map((entry, i) => (
            <HomeArcadeCard
              key={`${entry.kind}-${entry.item.id}`}
              kind={entry.kind}
              item={entry.item}
              index={i}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No matching tools or games</p>
          <span>Try clearing your search or choosing another category.</span>
        </div>
      )}
    </section>
  )
}
