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
import type { Tool } from "@/types"

interface Props {
  tools:      Tool[]
  categories: { key: string; label: string }[]
}

type SortMode = "featured" | "alpha"

export default function ToolsFilter({ tools, categories }: Props) {
  const [active, setActive] = useState("all")
  const [search, setSearch] = useState("")
  const [sort, setSort]     = useState<SortMode>("featured")

  const liveTools = useMemo(() => tools.filter(t => t.isLive), [tools])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = liveTools.filter(t => {
      const cat         = t.category.toLowerCase()
      const matchCat    = active === "all" || cat === active.toLowerCase()
      const matchSearch = !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        cat.includes(q)
      return matchCat && matchSearch
    })

    return [...base].sort((a, b) => {
      if (sort === "alpha") return a.name.localeCompare(b.name)
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1
      return (a.order ?? 99) - (b.order ?? 99)
    })
  }, [liveTools, active, search, sort])

  return (
    <div className="flex flex-col gap-6">
      <div className="cg-explorer-bar mb-0">
        <div className="w-full sm:w-80">
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search live tools..."
            aria-label="Search tools"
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
          <Badge variant="brand">{filtered.length} Live</Badge>
          <Select value={sort} onValueChange={v => setSort(v as SortMode)}>
            <SelectTrigger aria-label="Sort tools">
              <SelectValue placeholder="Sort tools" />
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
          {categories.map(cat => (
            <TabsTrigger key={cat.key} value={cat.key}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filtered.length > 0 ? (
        <div className="cg-catalog-grid">
          {filtered.map((tool, i) => (
            <HomeArcadeCard key={tool.id} kind="tool" item={tool} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No tools found</p>
          <span>Try a different search keyword or category.</span>
        </div>
      )}
    </div>
  )
}
