import { fetchTools }  from "@/lib/api"
import AIFilter        from "@/components/ui/AIFilter"
import type { Metadata } from "next"

export const revalidate = 60

export const metadata: Metadata = {
  title:        "AI Tools — CUBOSAPIENS",
  description:  "Free AI-powered tools — intelligent workflows and discovery on CUBOSAPIENS.",
  keywords:     ["free AI tools", "AI chat", "AI writer", "AI utilities", "cubosapiens"],
  authors:      [{ name: "AI Tools — CUBOSAPIENS", url: "https://cubosapiens.world/ai" }],
  creator:      "CUBOSAPIENS",
  metadataBase: new URL("https://cubosapiens.world/ai"),
  alternates: {
    canonical: "https://cubosapiens.world/ai",
  },
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://cubosapiens.world/ai",
    siteName:    "CUBOSAPIENS",
    title:       "CUBOSAPIENS — Free AI Tools",
    description: "Free AI-powered tools for everyone. No accounts. No cost. Just open and use.",
    images: [{
      url:    "https://cubosapiens.world/og-image.png",
      width:  1200,
      height: 630,
      alt:    "CUBOSAPIENS — Free AI Tools",
    }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "CUBOSAPIENS — Free AI Tools",
    description: "Free AI-powered tools for everyone. No accounts. No cost.",
    images:      ["https://cubosapiens.world/og-image.png"],
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-image-preview": "large",
      "max-snippet":       -1,
      "max-video-preview": -1,
    },
  },
}

export default async function AIPage() {
  const rawTools   = await fetchTools({ category: "ai" })
  const liveAiTools = rawTools.filter(t => t.isLive)

  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="section-tag">Powered by AI</span>
        <h1 className="page-hero-title">AI Studio</h1>
        <p className="page-hero-sub">
          {liveAiTools.length} live AI tool{liveAiTools.length !== 1 ? "s" : ""} — instant browser access with zero accounts.
        </p>
      </div>

      <AIFilter tools={liveAiTools} />
    </div>
  )
}
