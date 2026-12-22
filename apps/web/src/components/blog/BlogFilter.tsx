"use client"

import { useState, useMemo } from "react"
import BlogCard from "@/components/blog/BlogCard"
import { TAG_LABELS } from "@/lib/utils"
import type { BlogPostMeta, BlogTag } from "@/types"

const CATEGORY_ORDER: BlogTag[] = [
  "platform",
  "tools",
  "games",
  "ai",
  "guides",
  "technical",
  "oss",
  "general",
]

const PAGE_SIZE = 12

const CONTRIBUTE_URL =
  "https://github.com/CuboSapiens/cubosapiens/blob/main/CONTRIBUTING.md#writing-a-blog-post"

type SortMode = "newest" | "quickest" | "alpha"

interface Props {
  blogs:  BlogPostMeta[]
  counts: Record<string, number>
}

export default function BlogFilter({ blogs, counts }: Props) {
  const [active, setActive]       = useState<string>("all")
  const [query, setQuery]         = useState("")
  const [sort, setSort]           = useState<SortMode>("newest")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const categories = useMemo(() => {
    const items = [{ key: "all", label: "All", count: counts.all ?? blogs.length }]
    for (const key of CATEGORY_ORDER) {
      const count = counts[key] ?? 0
      if (count > 0) {
        items.push({ key, label: TAG_LABELS[key], count })
      }
    }
    return items
  }, [counts, blogs.length])

  const featuredBlogs = useMemo(
    () => blogs.filter(b => b.featured).slice(0, 2),
    [blogs]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = blogs.filter(blog => {
      const matchesCategory =
        active === "all" ||
        blog.category === active ||
        blog.tags.includes(active as BlogTag)

      if (!matchesCategory) return false
      if (!q) return true

      return (
        blog.title.toLowerCase().includes(q) ||
        blog.description.toLowerCase().includes(q) ||
        blog.author.toLowerCase().includes(q) ||
        blog.keywords.some(k => k.toLowerCase().includes(q)) ||
        blog.tags.some(t => TAG_LABELS[t].toLowerCase().includes(q))
      )
    })

    const sorted = [...base]
    if (sort === "quickest") {
      sorted.sort((a, b) => a.readingTimeMin - b.readingTimeMin)
    } else if (sort === "alpha") {
      sorted.sort((a, b) => a.title.localeCompare(b.title))
    }
    return sorted
  }, [active, blogs, query, sort])

  const showFeaturedSpotlight =
    active === "all" && !query.trim() && sort === "newest" && featuredBlogs.length > 0

  const listBlogs = useMemo(() => {
    if (!showFeaturedSpotlight || blogs.length <= 4) return filtered
    const featuredSlugs = new Set(featuredBlogs.map(f => f.slug))
    return filtered.filter(b => !featuredSlugs.has(b.slug))
  }, [showFeaturedSpotlight, blogs.length, filtered, featuredBlogs])

  const visibleBlogs = listBlogs.slice(0, visibleCount)
  const remaining    = Math.max(0, listBlogs.length - visibleBlogs.length)

  function handleCategoryChange(key: string) {
    setActive(key)
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <>
      {showFeaturedSpotlight && (
        <section className="blog-featured-section" aria-label="Featured articles">
          <div className="blog-section-heading-row">
            <span className="section-tag">Start here</span>
            <h2 className="blog-section-heading">Featured Reads</h2>
          </div>
          <div className="blog-featured-grid">
            {featuredBlogs.map(blog => (
              <BlogCard key={`featured-${blog.slug}`} blog={blog} variant="featured" />
            ))}
          </div>
        </section>
      )}

      {/* Search + Sort controls */}
      <div className="blog-controls">
        <div className="blog-search-box">
          <i className="fa-solid fa-magnifying-glass blog-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="blog-search-input"
            placeholder="Search articles, tools, games, or topics..."
            value={query}
            onChange={e => {
              setQuery(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            aria-label="Search blog articles"
          />
          {query && (
            <button
              type="button"
              className="blog-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="blog-sort-wrap">
          <label htmlFor="blog-sort-select" className="blog-sort-label">
            <i className="fa-solid fa-arrow-up-wide-short" aria-hidden="true" /> Sort
          </label>
          <select
            id="blog-sort-select"
            className="blog-sort-select"
            value={sort}
            onChange={e => setSort(e.target.value as SortMode)}
          >
            <option value="newest">Newest first</option>
            <option value="quickest">Quickest read</option>
            <option value="alpha">Title (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Category tabs with counts */}
      <div className="filter-tabs" role="tablist" aria-label="Blog categories">
        {categories.map(cat => (
          <button
            key={cat.key}
            role="tab"
            aria-selected={active === cat.key}
            className={`filter-tab ${active === cat.key ? "filter-tab-active" : ""}`}
            onClick={() => handleCategoryChange(cat.key)}
          >
            {cat.label} <span className="blog-tab-count">{cat.count}</span>
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="tools-count">
        Showing {visibleBlogs.length} of {listBlogs.length} article{listBlogs.length !== 1 ? "s" : ""}
      </p>

      {/* Grid */}
      {visibleBlogs.length > 0 ? (
        <div className="blog-grid">
          {visibleBlogs.map(blog => (
            <BlogCard key={blog.slug} blog={blog} />
          ))}

          <a
            href={CONTRIBUTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-new-card"
          >
            <span className="blog-new-plus">
              <i className="fa-solid fa-plus" aria-hidden="true" />
            </span>
            <span className="blog-new-label">Contribute an HTML blog via PR</span>
            <span className="blog-new-sub">Static HTML5 · Zero build friction</span>
          </a>
        </div>
      ) : (
        <div className="empty-state">
          <p>No matching articles found</p>
          <span>Try clearing your search or switching categories.</span>
        </div>
      )}

      {remaining > 0 && (
        <div className="blog-load-more-wrap">
          <button
            type="button"
            className="blog-load-more-btn"
            onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
          >
            Load more articles ({remaining} remaining)
          </button>
        </div>
      )}
    </>
  )
}
