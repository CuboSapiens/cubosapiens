"use client"

import { useEffect, useState } from "react"
import type { BlogHeading } from "@/types"

interface Props {
  headings: BlogHeading[]
}

export default function BlogTableOfContents({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "")

  useEffect(() => {
    if (headings.length === 0) return

    const elements = headings
      .map(h => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(entry => entry.isIntersecting)
        if (visible?.target.id) {
          setActiveId(visible.target.id)
        }
      },
      {
        rootMargin: "-90px 0px -65% 0px",
        threshold:  0,
      }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav className="blog-toc" aria-label="Table of contents">
      <p className="blog-sidebar-title">
        <i className="fa-solid fa-list-ul" aria-hidden="true" /> On this page
      </p>
      <ul className="blog-toc-list">
        {headings.map(heading => (
          <li
            key={heading.id}
            className={`blog-toc-item ${heading.level === 3 ? "blog-toc-item-sub" : ""}`}
          >
            <a
              href={`#${heading.id}`}
              className={`blog-toc-link ${activeId === heading.id ? "blog-toc-link-active" : ""}`}
              onClick={() => setActiveId(heading.id)}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
