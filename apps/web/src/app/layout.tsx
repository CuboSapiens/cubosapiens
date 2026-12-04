import type { Metadata }                    from "next"
import { Sora, Space_Grotesk, Inter, Geist } from "next/font/google"
import "./globals.css"
import BackToTop   from "@/components/BackToTop"
import AppSidebar  from "@/components/layout/AppSidebar"
import Footer      from "@/components/layout/Footer"
import TrackVisit  from "@/components/TrackVisit"
import CookieBanner from "@/components/CookieBanner"
import { cn }       from "@/lib/utils"
import { fetchTools, fetchGames } from "@/lib/api"
import { getAllBlogs } from "@/lib/blogLoader"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const sora = Sora({
  subsets:  ["latin"],
  weight:   "400",
  variable: "--font-display",
  display:  "swap",
})

const space = Space_Grotesk({
  subsets:  ["latin"],
  weight:   ["300", "400", "600", "700"],
  variable: "--font-heading",
  display:  "swap",
})

const inter = Inter({
  subsets:  ["latin"],
  variable: "--font-body",
  display:  "swap",
})

export const metadata: Metadata = {
  title: {
    default:  "CUBOSAPIENS",
    template: "%s | CUBOSAPIENS",
  },
  description: "Free browser tools, games and AI for everyone. No signup. No cost.",
  keywords:    ["free tools", "GPS photo stamp", "QR generator", "browser tools", "free online tools", "online games", "password generator"],
  authors:     [{ name: "CUBOSAPIENS" }],
  creator:     "CUBOSAPIENS",
  metadataBase: new URL("https://cubosapiens.world"),
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://cubosapiens.world",
    siteName:    "CUBOSAPIENS",
    title:       "CUBOSAPIENS",
    description: "Free browser tools, games and AI for everyone. No signup. No cost.",
    images: [{
      url:    "/og-image.png",
      width:  1200,
      height: 630,
      alt:    "CUBOSAPIENS",
    }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "CUBOSAPIENS",
    description: "Free browser tools, games and AI for everyone.",
    images:      ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [rawTools, rawGames] = await Promise.all([
    fetchTools(),
    fetchGames(),
  ])

  const liveTools = rawTools.filter(t => t.isLive)
  const liveGames = rawGames.filter(g => g.isLive)
  const hasLiveAi = liveTools.some(t => t.category.toLowerCase() === "ai")
  const blogCount = getAllBlogs().length

  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/vendor/fontawesome/css/all.min.css" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2633780400369885"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${sora.variable} ${space.variable} ${inter.variable}`}>
        <TrackVisit />
        <div className="app-shell">
          <AppSidebar
            hasLiveAi={hasLiveAi}
            tools={liveTools}
            games={liveGames}
            blogCount={blogCount}
          />
          <div className="app-content">
            <main className="app-main">{children}</main>
            <Footer />
          </div>
        </div>
        <CookieBanner />
        <BackToTop />
      </body>
    </html>
  )
}
