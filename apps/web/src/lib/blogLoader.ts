// ─────────────────────────────────────────────────────────────
// blogLoader.ts
// Reads blog metadata from generated/blogIndex.ts and lazily
// imports per-article HTML payloads via generated/blogLoaders.ts.
// Works seamlessly in Next.js dev, static SSG builds, and
// Cloudflare Workers (no runtime `fs` access required).
// ─────────────────────────────────────────────────────────────

import { blogPostsIndex }     from "./generated/blogIndex"
import { blogContentLoaders } from "./generated/blogLoaders"
import type { BlogPost, BlogPostMeta, BlogTag } from "@/types"

export type { BlogPost, BlogPostMeta }

/** Returns every slug in the blogs directory. */
export function getAllBlogSlugs(): string[] {
  return blogPostsIndex.map(post => post.slug)
}

/** Returns metadata for all posts sorted newest-first (featured prioritized on ties). */
export function getAllBlogs(): BlogPostMeta[] {
  return [...blogPostsIndex].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    return a.title.localeCompare(b.title)
  })
}

/** Returns metadata for a single post without loading its HTML body. */
export function getBlogMetaBySlug(slug: string): BlogPostMeta | null {
  return blogPostsIndex.find(post => post.slug === slug) ?? null
}

/** Loads metadata + HTML body for a single post. Returns null if not found. */
export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const meta   = getBlogMetaBySlug(slug)
  const loader = blogContentLoaders[slug]
  if (!meta || !loader) return null

  const payload = await loader()
  return {
    ...meta,
    html: payload.html,
  }
}

/** Returns posts that include a given tag or category, newest-first. */
export function getBlogsByTag(tag: BlogTag): BlogPostMeta[] {
  return getAllBlogs().filter(b => b.category === tag || b.tags.includes(tag))
}

/** Returns up to `limit` related posts ranked by shared category and tags. */
export function getRelatedBlogs(slug: string, limit = 3): BlogPostMeta[] {
  const current = getBlogMetaBySlug(slug)
  if (!current) return []

  return getAllBlogs()
    .filter(post => post.slug !== slug)
    .map(post => {
      let score = 0
      if (post.category === current.category) score += 3
      for (const tag of post.tags) {
        if (current.tags.includes(tag)) score += 2
      }
      return { post, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(entry => entry.post)
}

/** Returns category counts for building scalable filter tabs. */
export function getBlogCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = { all: blogPostsIndex.length }
  for (const post of blogPostsIndex) {
    const unique = new Set<string>([post.category, ...post.tags])
    for (const key of unique) {
      counts[key] = (counts[key] ?? 0) + 1
    }
  }
  return counts
}
