import Link from "next/link"
import type { BlogPostMeta } from "@/types"
import { formatDate, getInitials, TAG_LABELS } from "@/lib/utils"

interface Props {
  blog:     BlogPostMeta
  variant?: "default" | "featured"
}

export default function BlogCard({ blog, variant = "default" }: Props) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={`blog-card cg-goldbar-surface ${variant === "featured" ? "blog-card-featured" : ""}`}
    >
      <div className="blog-card-top">
        <div className="blog-card-tags">
          {blog.featured && (
            <span className="blog-tag blog-tag-featured">
              <i className="fa-solid fa-star" aria-hidden="true" /> Featured
            </span>
          )}
          {blog.tags.slice(0, 3).map(tag => (
            <span key={tag} className={`blog-tag blog-tag-${tag}`}>
              {TAG_LABELS[tag]}
            </span>
          ))}
        </div>
        <span className="blog-card-read-pill">
          <i className="fa-regular fa-clock" aria-hidden="true" /> {blog.readingTimeMin} min
        </span>
      </div>

      <h2 className="blog-card-title">{blog.title}</h2>

      <p className="blog-card-excerpt">{blog.description}</p>

      <div className="blog-card-footer">
        <div className="blog-card-author">
          <span className="blog-author-avatar" aria-hidden="true">
            {getInitials(blog.author)}
          </span>
          <div className="blog-author-stack">
            <span className="blog-author-name">{blog.author}</span>
            <span className="blog-card-date">{formatDate(blog.date)}</span>
          </div>
        </div>

        <span className="blog-card-cta">
          Read <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
