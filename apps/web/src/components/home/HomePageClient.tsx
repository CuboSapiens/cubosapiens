"use client"

import Link from "next/link"
import { ArrowRight, FileText, Gamepad2, Sparkles, Wrench } from "lucide-react"
import HomeArcadeCard     from "@/components/home/HomeArcadeCard"
import HomeExplorer       from "@/components/home/HomeExplorer"
import OnboardingGreeting from "@/components/ui/OnboardingGreeting"
import AiAccessButton     from "@/components/ui/AIAccessButton"
import { Badge }          from "@/components/ui/badge"
import { Button }         from "@/components/ui/button"
import { ScrollRail }     from "@/components/ui/scroll-rail"
import type { BlogPostMeta, Games, Tool } from "@/types"
import { formatDate, TAG_LABELS } from "@/lib/utils"

interface Props {
  tools: Tool[]
  games: Games[]
  blogs: BlogPostMeta[]
}

export default function HomePageClient({ tools, games, blogs }: Props) {
  const liveTools = tools.filter(t => t.isLive)
  const liveGames = games.filter(g => g.isLive)

  const aiTools   = liveTools.filter(t => t.category.toLowerCase() === "ai")
  const aiHasLive = aiTools.length > 0

  // Featured Games: prioritized by isFeatured === true, then remaining live games
  const featuredGames = [
    ...liveGames.filter(g => g.isFeatured),
    ...liveGames.filter(g => !g.isFeatured),
  ]

  // Featured Tools: live API isFeatured === true tools
  const featuredTools = liveTools.filter(t => t.isFeatured)
  const featuredToolsList =
    featuredTools.length > 0 ? featuredTools : liveTools.slice(0, 8)

  // Live PDF Tools (case-insensitive category match)
  const pdfTools = liveTools.filter(t => t.category.toLowerCase() === "pdf")

  // Top Spotlight picks for hero mosaic
  const spotlightGames = featuredGames.slice(0, 2)
  const spotlightTools = featuredToolsList.slice(0, 4)

  return (
    <div className="cg-page-wrap">
      <div className="cg-main">
        {/* Mobile quick-jump strip */}
        <div className="cg-mobile-strip">
          <a href="#featured-games" className="cg-mobile-pill">
            <i className="fa-solid fa-gamepad" aria-hidden="true" /> Featured Games
          </a>
          <a href="#featured-tools" className="cg-mobile-pill">
            <i className="fa-solid fa-star" aria-hidden="true" /> Featured Tools
          </a>
          <a href="#pdf-tools" className="cg-mobile-pill">
            <i className="fa-solid fa-file-pdf" aria-hidden="true" /> PDF Tools
          </a>
          <a href="#explore" className="cg-mobile-pill">
            <i className="fa-solid fa-compass" aria-hidden="true" /> Explore All
          </a>
        </div>

        {/* ── 1. CRAZYGAMES-STYLE HERO SPOTLIGHT BENTO ── */}
        <section id="spotlight" className="cg-hero-bento">
          <div className="cg-hero-banner">
            <OnboardingGreeting />

            <div className="cg-hero-eyebrow-row">
              <Badge variant="brand">
                <span className="cg-live-pulse" /> Instant Browser Arcade &amp; Toolkit
              </Badge>
              <Badge variant="default">Zero Signup</Badge>
              <Badge variant="default">100% Free</Badge>
            </div>

            <h1 className="cg-hero-title">
              Play. Create. Compute.
              <span className="cg-hero-accent"> All in Your Browser.</span>
            </h1>

            <p className="cg-hero-copy">
              Jump straight into instant HTML5 games, client-side PDF &amp; image utilities, developer
              tools, and AI workflows — engineered for speed with zero logins.
            </p>

            <div className="cg-hero-cta-row">
              <Link href={spotlightGames[0] ? `/games/${spotlightGames[0].slug}` : "/games"}>
                <Button variant="brand" size="lg">
                  <Gamepad2 className="h-4 w-4" />
                  <span>Play {spotlightGames[0]?.name || "Featured Games"}</span>
                </Button>
              </Link>

              <Link href="/tools">
                <Button variant="outline" size="lg">
                  <Wrench className="h-4 w-4" />
                  <span>Browse {liveTools.length} Tools</span>
                </Button>
              </Link>

              <AiAccessButton
                href="/ai"
                label="AI Studio"
                icon={<i className="fa-solid fa-robot" aria-hidden="true" />}
                className="cg-ai-pill-btn"
                hasLive={aiHasLive}
              />
            </div>

            <div className="cg-hero-metrics">
              <div className="cg-metric">
                <strong>{liveGames.length}</strong>
                <span>Live Games</span>
              </div>
              <div className="cg-metric">
                <strong>{liveTools.length}</strong>
                <span>Live Tools</span>
              </div>
              <div className="cg-metric">
                <strong>{pdfTools.length}</strong>
                <span>PDF Utilities</span>
              </div>
              <div className="cg-metric">
                <strong>0</strong>
                <span>Accounts Needed</span>
              </div>
            </div>
          </div>

          {/* Right Bento Grid of Featured Spotlight Tiles */}
          <div className="cg-hero-mosaic" aria-label="Spotlight picks">
            {spotlightGames.map((game, i) => (
              <HomeArcadeCard
                key={`spot-game-${game.id}`}
                kind="game"
                item={game}
                index={i}
                compact
              />
            ))}
            {spotlightTools.map((tool, i) => (
              <HomeArcadeCard
                key={`spot-tool-${tool.id}`}
                kind="tool"
                item={tool}
                index={i + 2}
                compact
              />
            ))}
          </div>
        </section>

        {/* ── 2. FEATURED GAMES SECTION ── */}
        {featuredGames.length > 0 && (
          <section id="featured-games" className="cg-section">
            <div className="cg-section-header">
              <div>
                <div className="cg-section-title-row">
                  <span className="cg-section-icon">
                    <Gamepad2 className="h-4 w-4" />
                  </span>
                  <h2 className="cg-section-title">Featured Games</h2>
                  <Badge variant="brand">{featuredGames.length}</Badge>
                </div>
                <p className="cg-section-sub">
                  Instant HTML5 arcade, puzzle, and strategy games — zero downloads required.
                </p>
              </div>

              <Link href="/games" className="cg-see-all-link">
                <span>All Games</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ScrollRail ariaLabel="Featured Games">
              {featuredGames.map((game, i) => (
                <div key={game.id} className="cg-rail-item">
                  <HomeArcadeCard kind="game" item={game} index={i} />
                </div>
              ))}
            </ScrollRail>
          </section>
        )}

        {/* ── 3. FEATURED TOOLS SECTION ── */}
        {featuredToolsList.length > 0 && (
          <section id="featured-tools" className="cg-section">
            <div className="cg-section-header">
              <div>
                <div className="cg-section-title-row">
                  <span className="cg-section-icon">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h2 className="cg-section-title">Featured Tools</h2>
                  <Badge variant="brand">{featuredToolsList.length}</Badge>
                </div>
                <p className="cg-section-sub">
                  Most-used client-side utilities — private, fast, and built to run locally in your browser.
                </p>
              </div>

              <Link href="/tools" className="cg-see-all-link">
                <span>All Tools</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <ScrollRail ariaLabel="Featured Tools">
              {featuredToolsList.map((tool, i) => (
                <div key={tool.id} className="cg-rail-item">
                  <HomeArcadeCard kind="tool" item={tool} index={i + 1} />
                </div>
              ))}
            </ScrollRail>
          </section>
        )}

        {/* ── 4. PDF TOOLS SECTION ── */}
        {pdfTools.length > 0 && (
          <section id="pdf-tools" className="cg-section cg-pdf-spotlight">
            <div className="cg-section-header">
              <div>
                <div className="cg-section-title-row">
                  <span className="cg-section-icon">
                    <FileText className="h-4 w-4" />
                  </span>
                  <h2 className="cg-section-title">PDF Tools</h2>
                  <Badge variant="brand">{pdfTools.length} Live</Badge>
                </div>
                <p className="cg-section-sub">
                  Merge and read PDFs securely in your browser — your documents never leave your device.
                </p>
              </div>

              <Link href="/tools" className="cg-see-all-link">
                <span>Explore Tool Hub</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="cg-pdf-grid">
              {pdfTools.map((tool, i) => (
                <HomeArcadeCard key={tool.id} kind="tool" item={tool} index={i + 3} />
              ))}
            </div>
          </section>
        )}

        {/* ── 5. INTERACTIVE EXPLORE CATALOG ── */}
        <HomeExplorer tools={liveTools} games={liveGames} />

        {/* ── 6. LATEST GUIDES & BLOGS ── */}
        {blogs.length > 0 && (
          <section id="guides" className="cg-section">
            <div className="cg-section-header">
              <div>
                <div className="cg-section-title-row">
                  <span className="cg-section-icon">
                    <i className="fa-solid fa-newspaper" aria-hidden="true" />
                  </span>
                  <h2 className="cg-section-title">Latest Guides &amp; Stories</h2>
                  <Badge variant="default">{blogs.length}</Badge>
                </div>
                <p className="cg-section-sub">
                  Learn how CuboSapiens works and explore deep-dive platform guides.
                </p>
              </div>

              <Link href="/blog" className="cg-see-all-link">
                <span>All Articles</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="cg-blog-strip">
              {blogs.slice(0, 3).map(blog => (
                <Link key={blog.slug} href={`/blog/${blog.slug}`} className="blog-card">
                  <div className="blog-card-top">
                    <div className="blog-card-tags">
                      {blog.tags.slice(0, 2).map(tag => (
                        <span key={tag} className={`blog-tag blog-tag-${tag}`}>
                          {TAG_LABELS[tag]}
                        </span>
                      ))}
                    </div>
                    <span className="blog-card-read-pill">
                      <i className="fa-regular fa-clock" aria-hidden="true" /> {blog.readingTimeMin} min
                    </span>
                  </div>
                  <h3 className="blog-card-title">{blog.title}</h3>
                  <p className="blog-card-excerpt">{blog.description}</p>
                  <div className="blog-card-footer">
                    <span className="blog-card-date">{formatDate(blog.date)}</span>
                    <span className="blog-card-cta">
                      Read <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
