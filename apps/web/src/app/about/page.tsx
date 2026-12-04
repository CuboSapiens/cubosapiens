import Link from "next/link"
import { fetchGames, fetchTools } from "@/lib/api"
import { getAllBlogs } from "@/lib/blogLoader"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"

export const revalidate = 60

export const metadata = {
  title:       "About",
  description: "CUBOSAPIENS is a free browser-based platform for tools, games and AI. Built by a student developer from Chennai, India. No accounts, no cost, everything in one place.",
  openGraph: {
    title:       "About CUBOSAPIENS — Free Tools, Games & AI",
    description: "Learn about CUBOSAPIENS — why it was built, what it offers, and where it is going.",
    url:         "https://cubosapiens.world/about",
  },
}

export default async function AboutPage() {
  const [rawTools, rawGames] = await Promise.all([
    fetchTools(),
    fetchGames(),
  ])

  const liveTools     = rawTools.filter(t => t.isLive)
  const liveGames     = rawGames.filter(g => g.isLive)
  const blogs         = getAllBlogs()
  const featuredTools = liveTools.filter(t => t.isFeatured).slice(0, 8)
  const showcaseTools = featuredTools.length > 0 ? featuredTools : liveTools.slice(0, 8)

  const values = [
    {
      icon:  "fa-solid fa-shield-halved",
      title: "Privacy First",
      desc:  "All tool processing happens in your browser. We never upload or store your files on any server. Your data stays on your device.",
    },
    {
      icon:  "fa-solid fa-infinity",
      title: "Always Free",
      desc:  "Core tools and games will always be completely free. We sustain the platform through non-intrusive advertising — never paywalls.",
    },
    {
      icon:  "fa-solid fa-earth-asia",
      title: "Built for Everyone",
      desc:  "Simple enough for any internet user. Powerful enough for developers and professionals. No technical knowledge required.",
    },
    {
      icon:  "fa-solid fa-code-branch",
      title: "Open Source",
      desc:  "CUBOSAPIENS is fully open source on GitHub. Developers can contribute tools, games, blogs, or fix bugs together.",
    },
  ]

  const stats = [
    { value: String(liveTools.length), label: "Live Tools" },
    { value: String(liveGames.length), label: "Playable Games" },
    { value: String(blogs.length),     label: "Guides & Blogs" },
    { value: "0",                      label: "Accounts Needed" },
  ]

  return (
    <div className="page-container">
      {/* Hero */}
      <div className="page-hero">
        <span className="section-tag">Our story</span>
        <h1 className="page-hero-title">
          Built by a student.<br />Free for everyone.
        </h1>
        <p className="page-hero-sub">
          CUBOSAPIENS was born from a simple frustration — why do you need to open ten different websites to use ten different tools? We built one place where you can find everything you need, free, without signing up.
        </p>
      </div>

      {/* Dynamic Stats */}
      <div className="about-stats">
        {stats.map((s, i) => (
          <div key={i} className="about-stat-item cg-goldbar-surface">
            <span className="about-stat-value">{s.value}</span>
            <span className="about-stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="about-values">
        {values.map((v, i) => (
          <div key={i} className="about-card cg-goldbar-surface">
            <div className="about-card-icon-wrap">
              <i className={v.icon} aria-hidden="true" />
            </div>
            <h3 className="about-card-title">{v.title}</h3>
            <p className="about-card-desc">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Dynamic Featured Tools */}
      {showcaseTools.length > 0 && (
        <div className="mb-14">
          <div className="cg-section-header">
            <div>
              <h2 className="cg-section-title">Featured Live Tools</h2>
              <p className="cg-section-sub">
                Pulled live from the CUBOSAPIENS catalog — click any card to open.
              </p>
            </div>
            <Link href="/tools" className="cg-see-all-link">
              <span>All {liveTools.length} Tools</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="cg-catalog-grid">
            {showcaseTools.map((tool, i) => (
              <HomeArcadeCard key={tool.id} kind="tool" item={tool} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Story */}
      <div className="about-section cg-goldbar-surface rounded-3xl p-8 md:p-10">
        <h2 className="about-heading" style={{ marginTop: 0 }}>The Problem We Solve</h2>
        <p className="about-text">
          Every day, millions of people search separately for an image editor, a QR code generator, a PDF merger, or a quick JSON formatter. Each search leads to a different website — some with paywalls, some requiring sign-ups, some cluttered with ads, some that do not work on mobile.
        </p>
        <p className="about-text">
          CUBOSAPIENS exists to solve this. We are building a single destination where developers, students, professionals, and everyday internet users can find every tool and browser game they need — organised, fast, free, and always available.
        </p>

        <h2 className="about-heading">How It Works</h2>
        <p className="about-text">
          Each tool and game on CUBOSAPIENS is an independent module isolated from the rest of the platform. When you open a tool, it runs inside your browser using modern Web APIs so your documents and images stay on your device.
        </p>

        <h2 className="about-heading">The Technology</h2>
        <p className="about-text">
          CUBOSAPIENS is built with Next.js 16 and TypeScript on Cloudflare edge infrastructure, paired with a Hono.js REST API on Cloudflare Workers and PostgreSQL on Supabase inside a Turborepo monorepo.
        </p>

        <h2 className="about-heading">Open Source and Community</h2>
        <p className="about-text">
          CUBOSAPIENS participates in GirlScript Summer of Code (GSSoC) 2026 and welcomes contributors of all skill levels — from building new standalone tools and HTML5 games to writing static HTML blog guides and improving UI accessibility.
        </p>

        <h2 className="about-heading">Get Involved</h2>
        <p className="about-text" style={{ marginBottom: 0 }}>
          Have a tool idea? Found a bug? Want to collaborate or contribute?{" "}
          <Link href="/contact" className="about-link">Contact us</Link>{" "}
          or find us on{" "}
          <a href="https://www.instagram.com/cubosapiens/" target="_blank" rel="noopener noreferrer" className="about-link">Instagram</a>,{" "}
          <a href="https://www.youtube.com/channel/UCsG60rRXZ302vmYDYg4j97g" target="_blank" rel="noopener noreferrer" className="about-link">YouTube</a>, and{" "}
          <a href="https://www.linkedin.com/company/cubosapiens" target="_blank" rel="noopener noreferrer" className="about-link">LinkedIn</a>.
        </p>
      </div>
    </div>
  )
}
