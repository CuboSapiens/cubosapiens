import type { Metadata } from "next"
import { getAllBlogs, getBlogCategoryCounts } from "@/lib/blogLoader"
import BlogFilter from "@/components/blog/BlogFilter"

export const metadata: Metadata = {
  title:        "Blog — CUBOSAPIENS",
  description:  "Guides, deep dives, tool walkthroughs, and engineering stories from CUBOSAPIENS.",
  keywords:     ["blog", "cubosapiens", "browser tools", "html5 games", "open source", "guides"],
  authors:      [{ name: "CUBOSAPIENS", url: "https://cubosapiens.world/blog" }],
  creator:      "CUBOSAPIENS",
  metadataBase: new URL("https://cubosapiens.world/blog"),
  alternates:   { canonical: "https://cubosapiens.world/blog" },
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://cubosapiens.world/blog",
    siteName:    "CUBOSAPIENS",
    title:       "Blog — CUBOSAPIENS",
    description: "Guides, deep dives, tool walkthroughs, and engineering stories from CUBOSAPIENS.",
    images: [{ url: "https://cubosapiens.world/og-image.png", width: 1200, height: 630, alt: "CUBOSAPIENS Blog" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Blog — CUBOSAPIENS",
    description: "Guides, deep dives, tool walkthroughs, and engineering stories from CUBOSAPIENS.",
    images:      ["https://cubosapiens.world/og-image.png"],
  },
}

export default function BlogPage() {
  const blogs  = getAllBlogs()
  const counts = getBlogCategoryCounts()
  const activeCategoryCount = Object.entries(counts).filter(
    ([key, value]) => key !== "all" && value > 0
  ).length

  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="section-tag">Knowledge hub</span>
        <h1 className="page-hero-title">CUBOSAPIENS Blog</h1>
        <p className="page-hero-sub">
          {blogs.length} article{blogs.length !== 1 ? "s" : ""} across{" "}
          {activeCategoryCount} categor{activeCategoryCount === 1 ? "y" : "ies"} — guides,
          tool deep dives, game playbooks, and open-source engineering.
        </p>
      </div>

      <BlogFilter blogs={blogs} counts={counts} />
    </div>
  )
}
