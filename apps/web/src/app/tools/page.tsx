import { fetchTools }  from "@/lib/api"
import ToolsFilter     from "@/components/ui/ToolsFilter"
import type { Metadata } from "next"

export const revalidate = 60

export const metadata: Metadata = {
  title:        "Tools — CUBOSAPIENS",
  description:  "Free browser-based tools for everyone. Geo Tag Photo, QR generator, image editor, PDF tools and more.",
  keywords:     ["free online tools", "browser tools", "GPS photo stamp", "QR code generator", "image compressor", "PDF merger", "word counter", "cubosapiens"],
  authors:      [{ name: "Tools — CUBOSAPIENS", url: "https://cubosapiens.world/tools" }],
  creator:      "CUBOSAPIENS",
  metadataBase: new URL("https://cubosapiens.world/tools"),
  alternates: {
    canonical: "https://cubosapiens.world/tools",
  },
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://cubosapiens.world/tools",
    siteName:    "CUBOSAPIENS",
    title:       "CUBOSAPIENS — Free Browser Tools",
    description: "Free browser tools for everyone. No accounts. No cost. Just open and use.",
    images: [{
      url:    "https://cubosapiens.world/og-image.png",
      width:  1200,
      height: 630,
      alt:    "CUBOSAPIENS — Free Tools",
    }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "CUBOSAPIENS — Free Browser Tools",
    description: "Free browser tools for everyone. No accounts. No cost.",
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

export default async function ToolsPage() {
  const rawTools  = await fetchTools()
  const liveTools = rawTools.filter(t => t.isLive && t.category.toLowerCase() !== "ai")

  const dynamicCats = Array.from(
    new Set(liveTools.map(t => t.category.toLowerCase()))
  ).sort()

  const categories = [
    { key: "all", label: "All" },
    ...dynamicCats.map(key => ({
      key,
      label: key === "pdf" ? "PDF" : key.charAt(0).toUpperCase() + key.slice(1),
    })),
  ]

  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="section-tag">Browser Utilities</span>
        <h1 className="page-hero-title">All Live Tools</h1>
        <p className="page-hero-sub">
          {liveTools.length} live browser utilities — client-side, instant, and completely free.
        </p>
      </div>

      <ToolsFilter tools={liveTools} categories={categories} />
    </div>
  )
}
