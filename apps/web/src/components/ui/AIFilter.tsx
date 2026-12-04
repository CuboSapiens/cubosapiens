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
import type { Tool } from "@/types"

interface Props {
  tools: Tool[]
}

type SortMode = "featured" | "alpha"

export default function AIFilter({ tools }: Props) {
  const [search, setSearch] = useState("")
  const [sort, setSort]     = useState<SortMode>("featured")

  const liveTools = useMemo(() => tools.filter(t => t.isLive), [tools])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = liveTools.filter(t => {
      if (!q) return true
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      )
    })

    return [...base].sort((a, b) => {
      if (sort === "alpha") return a.name.localeCompare(b.name)
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1
      return (a.order ?? 99) - (b.order ?? 99)
    })
  }, [liveTools, search, sort])

  return (
    <div className="flex flex-col gap-6">
      <div className="cg-explorer-bar mb-0">
        <div className="w-full sm:w-80">
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search live AI tools..."
            aria-label="Search AI tools"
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
          <Badge variant="brand">{filtered.length} Live AI</Badge>
          <Select value={sort} onValueChange={v => setSort(v as SortMode)}>
            <SelectTrigger aria-label="Sort AI tools">
              <SelectValue placeholder="Sort AI tools" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured" label="Featured First">Featured First</SelectItem>
              <SelectItem value="alpha" label="Title (A–Z)">Title (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="cg-catalog-grid">
          {filtered.map((tool, i) => (
            <HomeArcadeCard key={tool.id} kind="tool" item={tool} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No live AI tools available right now</p>
          <span>Explore our other browser utilities and games from the sidebar.</span>
        </div>
      )}
    </div>
  )
}
