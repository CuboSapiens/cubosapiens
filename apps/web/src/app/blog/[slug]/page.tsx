import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import {
  getAllBlogSlugs,
  getBlogBySlug,
  getBlogMetaBySlug,
  getRelatedBlogs,
} from "@/lib/blogLoader"
import { TAG_LABELS, formatDate, getInitials } from "@/lib/utils"
import BlogReadingProgress from "@/components/blog/BlogReadingProgress"
import BlogTableOfContents from "@/components/blog/BlogTableOfContents"
import BlogShareButton     from "@/components/blog/BlogShareButton"
import BlogCard            from "@/components/blog/BlogCard"

export const dynamicParams = false

export async function generateStaticParams() {
  return getAllBlogSlugs().map(slug => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogMetaBySlug(slug)
  if (!post) return { title: "Blog Not Found" }

  const ogImage = post.coverImage || "https://cubosapiens.world/og-image.png"

  return {
    title:       `${post.title} — CUBOSAPIENS Blog`,
    description: post.description,
    keywords:    post.keywords.length > 0 ? post.keywords : undefined,
    authors:     [{ name: post.author }],
    alternates:  { canonical: `https://cubosapiens.world/blog/${slug}` },
    openGraph: {
      type:          "article",
      title:         post.title,
      description:   post.description,
      publishedTime: post.date,
      modifiedTime:  post.updatedDate ?? undefined,
      url:           `https://cubosapiens.world/blog/${slug}`,
      siteName:      "CUBOSAPIENS",
      images:        [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card:        "summary_large_image",
      title:       post.title,
      description: post.description,
      images:      [ogImage],
    },
  }
}

function formatSlugLabel(slug: string): string {
  return slug
    .split("-")
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

export default async function BlogDetailPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const post = await getBlogBySlug(slug)

  if (!post) notFound()

  const relatedBlogs = getRelatedBlogs(slug, 3)
  const hasSidebar   =
    post.headings.length > 0 ||
    post.relatedTools.length > 0 ||
    post.relatedGames.length > 0

  const jsonLd = {
    "@context":    "https://schema.org",
    "@type":       "Article",
    headline:      post.title,
    description:   post.description,
    datePublished: post.date,
    dateModified:  post.updatedDate || post.date,
    author: {
      "@type": "Person",
      name:    post.author,
    },
    publisher: {
      "@type": "Organization",
      name:    "CUBOSAPIENS",
      url:     "https://cubosapiens.world",
    },
    mainEntityOfPage: `https://cubosapiens.world/blog/${slug}`,
  }

  return (
    <>
      <BlogReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="page-container">
        {/* Breadcrumb */}
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <Link href="/blog" className="blog-breadcrumb-link">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Blog
          </Link>
          <span className="blog-breadcrumb-sep">/</span>
          <span className="blog-breadcrumb-cat">{TAG_LABELS[post.category]}</span>
          <span className="blog-breadcrumb-sep">/</span>
          <span className="blog-breadcrumb-current">{post.title}</span>
        </nav>

        <div className={`blog-article-layout ${hasSidebar ? "" : "blog-article-layout-single"}`}>
          <article className="blog-article">
            {/* Header */}
            <header className="blog-article-header">
              <div className="blog-card-tags">
                {post.featured && (
                  <span className="blog-tag blog-tag-featured">
                    <i className="fa-solid fa-star" aria-hidden="true" /> Featured
                  </span>
                )}
                {post.tags.map(tag => (
                  <span key={tag} className={`blog-tag blog-tag-${tag}`}>
                    {TAG_LABELS[tag]}
                  </span>
                ))}
              </div>

              <h1 className="blog-article-title">{post.title}</h1>

              {post.description && (
                <p className="blog-article-lead">{post.description}</p>
              )}

              <div className="blog-article-meta-bar">
                <div className="blog-article-meta">
                  <span className="blog-author-avatar blog-author-avatar-lg" aria-hidden="true">
                    {getInitials(post.author)}
                  </span>
                  <div>
                    <p className="blog-author-name">
                      {post.authorGithub ? (
                        <a
                          href={`https://github.com/${post.authorGithub}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="blog-author-github-link"
                        >
                          {post.author}{" "}
                          <i className="fa-brands fa-github" aria-hidden="true" />
                        </a>
                      ) : (
                        post.author
                      )}
                    </p>
                    <p className="blog-article-date">
                      <span>{formatDate(post.date)}</span>
                      <span className="blog-meta-dot">·</span>
                      <span>{post.readingTimeMin} min read</span>
                      <span className="blog-meta-dot">·</span>
                      <span>{post.wordCount.toLocaleString()} words</span>
                    </p>
                  </div>
                </div>

                <BlogShareButton title={post.title} slug={post.slug} />
              </div>
            </header>

            <hr className="blog-article-divider" />

            {/* Mobile TOC */}
            {post.headings.length > 0 && (
              <details className="blog-mobile-toc">
                <summary className="blog-mobile-toc-summary">
                  <i className="fa-solid fa-list-ul" aria-hidden="true" /> Table of Contents ({post.headings.length})
                </summary>
                <div className="blog-mobile-toc-body">
                  <BlogTableOfContents headings={post.headings} />
                </div>
              </details>
            )}

            {/* Pre-sanitized HTML body */}
            <div
              className="blog-article-body"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            {/* Footer nav */}
            <div className="blog-article-back">
              <Link href="/blog" className="blog-breadcrumb-link">
                <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to all articles
              </Link>
              <Link href="/tools" className="blog-explore-link">
                Explore Tools <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Sticky Desktop Sidebar */}
          {hasSidebar && (
            <aside className="blog-sidebar" aria-label="Article navigation">
              <div className="blog-sidebar-sticky">
                {post.headings.length > 0 && (
                  <BlogTableOfContents headings={post.headings} />
                )}

                {(post.relatedTools.length > 0 || post.relatedGames.length > 0) && (
                  <div className="blog-sidebar-card">
                    <p className="blog-sidebar-title">
                      <i className="fa-solid fa-compass" aria-hidden="true" /> Try on CUBOSAPIENS
                    </p>
                    <div className="blog-sidebar-links">
                      {post.relatedTools.map(toolSlug => (
                        <Link
                          key={`tool-${toolSlug}`}
                          href={`/tools/${toolSlug}`}
                          className="blog-sidebar-pill"
                        >
                          <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
                          <span>{formatSlugLabel(toolSlug)}</span>
                        </Link>
                      ))}
                      {post.relatedGames.map(gameSlug => (
                        <Link
                          key={`game-${gameSlug}`}
                          href={`/games/${gameSlug}`}
                          className="blog-sidebar-pill"
                        >
                          <i className="fa-solid fa-gamepad" aria-hidden="true" />
                          <span>{formatSlugLabel(gameSlug)}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          )}
        </div>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <section className="blog-related-section" aria-label="Related articles">
            <div className="blog-section-heading-row">
              <span className="section-tag">Keep reading</span>
              <h2 className="blog-section-heading">More from CUBOSAPIENS</h2>
            </div>
            <div className="blog-grid">
              {relatedBlogs.map(related => (
                <BlogCard key={related.slug} blog={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
