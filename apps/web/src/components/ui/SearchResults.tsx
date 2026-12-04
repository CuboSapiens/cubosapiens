"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"
import BlogCard       from "@/components/blog/BlogCard"
import { Badge }      from "@/components/ui/badge"
import { Input }      from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { BlogPostMeta, Games, Tool } from "@/types"

interface Props {
  tools:        Tool[]
  games:        Games[]
  blogs?:       BlogPostMeta[]
  initialQuery: string
}

type SearchItem =
  | { itemType: "tool"; item: Tool; cat: string }
  | { itemType: "game"; item: Games; cat: string }
  | { itemType: "blog"; item: BlogPostMeta; cat: "blog" }

export default function SearchResults({
  tools,
  games,
  blogs = [],
  initialQuery,
}: Props) {
  const [query, setQuery]   = useState(initialQuery)
  const [active, setActive] = useState("all")

  const liveTools = useMemo(() => tools.filter(t => t.isLive), [tools])
  const liveGames = useMemo(() => games.filter(g => g.isLive), [games])

  const allItems = useMemo<SearchItem[]>(
    () => [
      ...liveGames.map(g => ({ itemType: "game" as const, item: g, cat: g.genre.toLowerCase() })),
      ...liveTools.map(t => ({ itemType: "tool" as const, item: t, cat: t.category.toLowerCase() })),
      ...blogs.map(b => ({ itemType: "blog" as const, item: b, cat: "blog" as const })),
    ],
    [liveGames, liveTools, blogs]
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allItems.filter(entry => {
      const matchCat =
        active === "all" ||
        (active === "game" && entry.itemType === "game") ||
        (active === "tool" && entry.itemType === "tool") ||
        (active === "blog" && entry.itemType === "blog")

      if (!matchCat) return false
      if (!q) return true

      if (entry.itemType === "blog") {
        return (
          entry.item.title.toLowerCase().includes(q) ||
          entry.item.description.toLowerCase().includes(q) ||
          entry.item.tags.some(t => t.toLowerCase().includes(q)) ||
          entry.item.keywords.some(k => k.toLowerCase().includes(q))
        )
      }

      return (
        entry.item.name.toLowerCase().includes(q) ||
        entry.item.description.toLowerCase().includes(q) ||
        entry.cat.includes(q)
      )
    })
  }, [allItems, active, query])

  return (
    <div className="flex flex-col gap-6">
      <div className="cg-explorer-bar mb-0">
        <div className="w-full sm:w-96">
          <Input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search live tools, games, and blogs..."
            aria-label="Search everything"
            autoFocus
            leftIcon={<Search className="h-3.5 w-3.5" />}
            rightSlot={
              query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null
            }
          />
        </div>

        <Badge variant="brand">{results.length} Result{results.length !== 1 ? "s" : ""}</Badge>
      </div>

      <Tabs value={active} onValueChange={setActive}>
        <TabsList>
          <TabsTrigger value="all">All ({allItems.length})</TabsTrigger>
          <TabsTrigger value="game">Games ({liveGames.length})</TabsTrigger>
          <TabsTrigger value="tool">Tools ({liveTools.length})</TabsTrigger>
          <TabsTrigger value="blog">Blogs ({blogs.length})</TabsTrigger>
        </TabsList>
      </Tabs>

      {results.length > 0 ? (
        <div className="cg-catalog-grid">
          {results.map((entry, i) => {
            if (entry.itemType === "tool") {
              return <HomeArcadeCard key={`tool-${entry.item.id}`} kind="tool" item={entry.item} index={i} />
            }
            if (entry.itemType === "game") {
              return <HomeArcadeCard key={`game-${entry.item.id}`} kind="game" item={entry.item} index={i} />
            }
            return <BlogCard key={`blog-${entry.item.slug}`} blog={entry.item} />
          })}
        </div>
      ) : (
        <div className="empty-state">
          <p>No results found</p>
          <span>Try different keywords or switch tabs above.</span>
        </div>
      )}
    </div>
  )
}
