import { fetchGames }  from "@/lib/api"
import GamesFilter     from "@/components/ui/GameFilter"
import type { Metadata } from "next"

export const revalidate = 60

export const metadata: Metadata = {
  title:        "Games — CUBOSAPIENS",
  description:  "Free browser games — no download. Play instantly on CUBOSAPIENS.",
  keywords:     ["free online games", "browser games", "CUBO SNAKE", "Virtual Games", "Pong CV", "Chess", "cubosapiens", "Arcade", "Puzzle", "Strategy"],
  authors:      [{ name: "Games — CUBOSAPIENS", url: "https://cubosapiens.world/games" }],
  creator:      "CUBOSAPIENS",
  metadataBase: new URL("https://cubosapiens.world/games"),
  alternates: {
    canonical: "https://cubosapiens.world/games",
  },
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://cubosapiens.world/games",
    siteName:    "CUBOSAPIENS",
    title:       "CUBOSAPIENS — Free Browser Games",
    description: "Free browser games for everyone. No cost. Just open and play.",
    images: [{
      url:    "https://cubosapiens.world/og-image.png",
      width:  1200,
      height: 630,
      alt:    "CUBOSAPIENS — Free Games",
    }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "CUBOSAPIENS — Free Browser Games",
    description: "Free browser games for everyone. Unlimited play. No cost.",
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

export default async function GamesPage() {
  const rawGames  = await fetchGames()
  const liveGames = rawGames.filter(g => g.isLive)

  const dynamicGenres = Array.from(
    new Set(liveGames.map(g => g.genre.toLowerCase()))
  ).sort()

  const genres = [
    { key: "all", label: "All" },
    ...dynamicGenres.map(key => ({
      key,
      label: key.replace(/\b\w/g, c => c.toUpperCase()),
    })),
  ]

  return (
    <div className="page-container">
      <div className="page-hero">
        <span className="section-tag">Play in browser</span>
        <h1 className="page-hero-title">Live Games</h1>
        <p className="page-hero-sub">
          {liveGames.length} playable HTML5 games — zero downloads, zero accounts, instant play.
        </p>
      </div>

      <GamesFilter games={liveGames} genres={genres} />
    </div>
  )
}
