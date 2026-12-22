// Build-time only. Reads content/blogs/*.html and generates:
//   1. src/lib/generated/blogIndex.ts      (lightweight metadata index — no HTML bodies)
//   2. src/lib/generated/posts/<slug>.json (per-article sanitized HTML body)
//   3. src/lib/generated/blogLoaders.ts    (code-split dynamic import map)
//
// Splitting metadata from per-article HTML prevents loading 100+ article bodies
// into memory on listing, search, and sitemap routes while keeping full
// Cloudflare Workers compatibility (zero runtime `fs` access).

import fs   from "fs"
import path from "path"

const ROOT          = path.join(import.meta.dirname, "..")
const BLOGS_DIR     = path.join(ROOT, "content", "blogs")
const GENERATED_DIR = path.join(ROOT, "src", "lib", "generated")
const POSTS_DIR     = path.join(GENERATED_DIR, "posts")
const INDEX_FILE    = path.join(GENERATED_DIR, "blogIndex.ts")
const LOADERS_FILE  = path.join(GENERATED_DIR, "blogLoaders.ts")

const VALID_TAGS = new Set([
  "platform",
  "tools",
  "games",
  "ai",
  "guides",
  "technical",
  "oss",
  "general",
])

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || "section"
}

function parseMetaTags(headHtml) {
  const meta = {}
  const metaRegex = /<meta\b([^>]*?)\/?\s*>/gi
  let match

  while ((match = metaRegex.exec(headHtml)) !== null) {
    const attrs = match[1]
    const nameMatch =
      attrs.match(/\b(?:name|property)\s*=\s*"([^"]*)"/i) ||
      attrs.match(/\b(?:name|property)\s*=\s*'([^']*)'/i)
    const contentMatch =
      attrs.match(/\bcontent\s*=\s*"([^"]*)"/i) ||
      attrs.match(/\bcontent\s*=\s*'([^']*)'/i)

    if (nameMatch && contentMatch) {
      const key = nameMatch[1].trim().toLowerCase()
      meta[key] = decodeEntities(contentMatch[1].trim())
    }
  }

  return meta
}

function extractTitle(headHtml, articleHtml) {
  const titleMatch = headHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)
  if (titleMatch && titleMatch[1].trim()) {
    return stripTags(titleMatch[1])
  }

  const h1Match = articleHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)
  if (h1Match && h1Match[1].trim()) {
    return stripTags(h1Match[1])
  }

  return "Untitled"
}

function extractArticleBody(rawHtml) {
  const articleMatch = rawHtml.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)
  if (articleMatch) return articleMatch[1].trim()

  const bodyMatch = rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)
  if (bodyMatch) return bodyMatch[1].trim()

  return rawHtml.trim()
}

function sanitizeHtml(html) {
  let clean = html
    // Remove HTML comments
    .replace(/<!--[\s\S]*?-->/g, "")
    // Strip dangerous container elements completely
    .replace(/<(script|style|iframe|object|embed|applet|noscript|template|svg\s+onload)[^>]*>[\s\S]*?<\/\1>/gi, "")
    // Strip dangerous self-closing / void elements
    .replace(/<(meta|link|base|frame|frameset|input|textarea|select|option|button|form)\b[^>]*\/?>/gi, "")
    .replace(/<\/(form|button|select|textarea)>/gi, "")
    // Strip leading H1 (page template renders the canonical H1 title)
    .replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "")
    // Remove inline event handlers (onclick, onerror, onload, etc.)
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Neutralize javascript:/vbscript:/data:text/html URIs in href/src
    .replace(/\b(href|src)\s*=\s*"\s*(?:javascript|vbscript|data:text\/html)[^"]*"/gi, '$1="#"')
    .replace(/\b(href|src)\s*=\s*'\s*(?:javascript|vbscript|data:text\/html)[^']*'/gi, "$1='#'")

  // Ensure external links open safely in a new tab
  clean = clean.replace(/<a\b([^>]*?)>/gi, (full, attrs) => {
    const hrefMatch =
      attrs.match(/\bhref\s*=\s*"([^"]*)"/i) ||
      attrs.match(/\bhref\s*=\s*'([^']*)'/i)
    if (!hrefMatch) return full

    const href = hrefMatch[1].trim()
    const isExternal =
      /^https?:\/\//i.test(href) &&
      !/^https?:\/\/(?:www\.)?cubosapiens\.world(?:\/|$)/i.test(href)

    if (!isExternal) return full
    if (/\btarget\s*=/i.test(attrs)) return full

    return `<a${attrs} target="_blank" rel="noopener noreferrer">`
  })

  return clean.trim()
}

function processHeadings(html) {
  const headings = []
  const usedIds  = new Map()

  const updatedHtml = html.replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, inner) => {
    const level = tag.toLowerCase() === "h2" ? 2 : 3
    const text  = stripTags(inner)
    if (!text) return full

    const idMatch =
      attrs.match(/\bid\s*=\s*"([^"]*)"/i) ||
      attrs.match(/\bid\s*=\s*'([^']*)'/i)

    let baseId = idMatch ? idMatch[1].trim() : slugifyHeading(text)
    if (!baseId) baseId = "section"

    const count = usedIds.get(baseId) ?? 0
    usedIds.set(baseId, count + 1)
    const finalId = count === 0 ? baseId : `${baseId}-${count + 1}`

    headings.push({ id: finalId, text, level })

    if (idMatch) {
      const updatedAttrs = attrs.replace(/\bid\s*=\s*(?:"[^"]*"|'[^']*')/i, `id="${finalId}"`)
      return `<${tag}${updatedAttrs}>${inner}</${tag}>`
    }

    return `<${tag} id="${finalId}"${attrs}>${inner}</${tag}>`
  })

  return { html: updatedHtml, headings }
}

function parseCsvList(value) {
  if (!value) return []
  return value
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
}

function parseTags(rawTags, rawCategory) {
  const parsed = parseCsvList(rawTags)
    .map(t => t.toLowerCase())
    .filter(t => VALID_TAGS.has(t))

  const categoryCandidate = (rawCategory || "").toLowerCase().trim()
  const category = VALID_TAGS.has(categoryCandidate)
    ? categoryCandidate
    : parsed[0] || "general"

  const uniqueTags = Array.from(new Set([category, ...parsed]))
  return { category, tags: uniqueTags }
}

function loadAndProcessPosts() {
  if (!fs.existsSync(BLOGS_DIR)) {
    fs.mkdirSync(BLOGS_DIR, { recursive: true })
    return []
  }

  const files = fs
    .readdirSync(BLOGS_DIR)
    .filter(f => f.endsWith(".html"))
    .sort()

  const seenSlugs = new Set()
  const processed = []

  for (const file of files) {
    const slug = file.replace(/\.html$/i, "")
    if (!/^[a-z0-9-]+$/i.test(slug)) {
      throw new Error(`[generate-blog-data] Invalid blog filename "${file}". Use lowercase letters, numbers, and hyphens only.`)
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`[generate-blog-data] Duplicate blog slug detected: "${slug}"`)
    }
    seenSlugs.add(slug)

    const rawHtml   = fs.readFileSync(path.join(BLOGS_DIR, file), "utf-8")
    const headMatch = rawHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)
    const headHtml  = headMatch ? headMatch[1] : ""
    const meta      = parseMetaTags(headHtml)

    const rawBody           = extractArticleBody(rawHtml)
    const sanitizedBody     = sanitizeHtml(rawBody)
    const { html, headings } = processHeadings(sanitizedBody)

    const plainText      = stripTags(html)
    const wordCount      = plainText.split(/\s+/).filter(Boolean).length
    const readingTimeMin = Math.max(1, Math.ceil(wordCount / 200))

    const title = extractTitle(headHtml, rawBody)
    const description =
      meta.description ||
      (plainText.length > 160 ? plainText.slice(0, 157).replace(/\s+\S*$/, "") + "..." : plainText)

    const { category, tags } = parseTags(meta.tags, meta.category)

    const date        = meta.published_time || meta["article:published_time"] || meta.date || "2026-01-01"
    const updatedDate = meta.updated_time || meta["article:modified_time"] || null
    const author      = meta.author || "CUBOSAPIENS"
    const authorGithub = meta["author:github"] || null
    const keywords    = parseCsvList(meta.keywords)
    const featured    = meta.featured === "true"
    const coverImage  = meta.cover || meta["og:image"] || null
    const relatedTools = parseCsvList(meta.related_tools)
    const relatedGames = parseCsvList(meta.related_games)

    processed.push({
      meta: {
        slug,
        title,
        description,
        author,
        authorGithub,
        date,
        updatedDate,
        category,
        tags,
        keywords,
        featured,
        coverImage,
        relatedTools,
        relatedGames,
        readingTimeMin,
        wordCount,
        headings,
      },
      html,
    })
  }

  return processed.sort((a, b) => (a.meta.date < b.meta.date ? 1 : -1))
}

function writeGeneratedArtifacts(posts) {
  fs.mkdirSync(POSTS_DIR, { recursive: true })

  // Remove stale generated post JSON files
  const activeFiles = new Set(posts.map(p => `${p.meta.slug}.json`))
  for (const existing of fs.readdirSync(POSTS_DIR)) {
    if (!activeFiles.has(existing)) {
      fs.unlinkSync(path.join(POSTS_DIR, existing))
    }
  }

  // Write individual post HTML JSON payloads
  for (const post of posts) {
    const postFile = path.join(POSTS_DIR, `${post.meta.slug}.json`)
    fs.writeFileSync(postFile, JSON.stringify({ html: post.html }))
  }

  // Write lightweight metadata index
  const indexContent = `// GENERATED FILE — do not edit by hand.
// Produced by scripts/generate-blog-data.mjs from content/blogs/*.html.

import type { BlogPostMeta } from "@/types"

export const blogPostsIndex: BlogPostMeta[] = ${JSON.stringify(
    posts.map(p => p.meta),
    null,
    2
  )}
`
  fs.writeFileSync(INDEX_FILE, indexContent)

  // Write code-split loader map
  const loaderEntries = posts
    .map(p => `  ${JSON.stringify(p.meta.slug)}: () => import("./posts/${p.meta.slug}.json"),`)
    .join("\n")

  const loadersContent = `// GENERATED FILE — do not edit by hand.
// Produced by scripts/generate-blog-data.mjs from content/blogs/*.html.

export type BlogContentPayload = { html: string }

export const blogContentLoaders: Record<string, () => Promise<BlogContentPayload>> = {
${loaderEntries}
}
`
  fs.writeFileSync(LOADERS_FILE, loadersContent)
}

const posts = loadAndProcessPosts()
writeGeneratedArtifacts(posts)

console.log(`[generate-blog-data] generated ${posts.length} HTML blog post(s)`)
