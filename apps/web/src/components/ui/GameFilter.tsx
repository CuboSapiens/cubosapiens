"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Games } from "@/types"

interface Props {
  games:  Games[]
  genres: { key: string; label: string }[]
}

type SortMode = "featured" | "alpha"

export default function GamesFilter({ games, genres }: Props) {
  const [active, setActive] = useState("all")
  const [search, setSearch] = useState("")
  const [sort, setSort]     = useState<SortMode>("featured")

  const liveGames = useMemo(() => games.filter(g => g.isLive), [games])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = liveGames.filter(g => {
      const genre       = g.genre.toLowerCase()
      const matchGenre  = active === "all" || genre === active.toLowerCase()
      const matchSearch = !q ||
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        genre.includes(q)
      return matchGenre && matchSearch
    })

    return [...base].sort((a, b) => {
      if (sort === "alpha") return a.name.localeCompare(b.name)
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1
      return (a.order ?? 99) - (b.order ?? 99)
    })
  }, [liveGames, active, search, sort])

  return (
    <div className="flex flex-col gap-6">
      <div className="cg-explorer-bar mb-0">
        <div className="w-full sm:w-80">
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search live games..."
            aria-label="Search games"
            leftIcon={<Search className="h-3.5 w-3.5" />}
            rightSlot={
              search ? (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null
            }
          />
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="live">{filtered.length} Playable</Badge>
          <Select value={sort} onValueChange={v => setSort(v as SortMode)}>
            <SelectTrigger aria-label="Sort games">
              <SelectValue placeholder="Sort games" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured" label="Featured First">Featured First</SelectItem>
              <SelectItem value="alpha" label="Title (A–Z)">Title (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={active} onValueChange={setActive}>
        <TabsList>
          {genres.map(genre => (
            <TabsTrigger key={genre.key} value={genre.key}>
              {genre.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filtered.length > 0 ? (
        <div className="cg-catalog-grid">
          {filtered.map((game, i) => (
            <HomeArcadeCard key={game.id} kind="game" item={game} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No live games found</p>
          <span>Try a different search or genre.</span>
        </div>
      )}
    </div>
  )
}
