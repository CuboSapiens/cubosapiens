"use client"

import { useState } from "react"

interface Props {
  title: string
  slug:  string
}

export default function BlogShareButton({ title, slug }: Props) {
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : `https://cubosapiens.world/blog/${slug}`

    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored if user cancels share sheet
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="blog-share-btn"
      aria-label="Share article"
    >
      <i
        className={copied ? "fa-solid fa-check" : "fa-solid fa-share-nodes"}
        aria-hidden="true"
      />
      <span>{copied ? "Link copied" : "Share"}</span>
    </button>
  )
}
