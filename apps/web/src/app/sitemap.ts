import type { MetadataRoute } from "next"
import { fetchTools, fetchGames } from "@/lib/api"
import { getAllBlogs } from "@/lib/blogLoader"

export default async function sitemap(): Promise<MetadataRoute.Sitemap>
{
  const [tools, games] = await Promise.all([fetchTools(), fetchGames()])
  const blogs = getAllBlogs()

  const toolPages = tools
    .filter(tool => tool.isLive)
    .map(tool => ({
      url:             `https://cubosapiens.world/tools/${tool.slug}`,
      lastModified:    new Date(tool.createdAt),
      changeFrequency: "weekly" as const,
      priority:        0.8,
    }))
  const gamePages = games
    .filter(game => game.isLive)
    .map(game => ({
      url:             `https://cubosapiens.world/games/${game.slug}`,
      lastModified:    new Date(game.createdAt),
      changeFrequency: "weekly" as const,
      priority:        0.9,
    }))
  const blogPages = blogs.map(blog => ({
    url:             `https://cubosapiens.world/blog/${blog.slug}`,
    lastModified:    new Date(blog.updatedDate || blog.date),
    changeFrequency: "monthly" as const,
    priority:        blog.featured ? 0.8 : 0.7,
  }))

  return [
    {
      url:             "https://cubosapiens.world",
      lastModified:    new Date(),
      changeFrequency: "daily",
      priority:        1.0,
    },
    {
      url:             "https://cubosapiens.world/tools",
      lastModified:    new Date(),
      changeFrequency: "daily",
      priority:        0.9,
    },
    {
      url:             "https://cubosapiens.world/games",
      lastModified:    new Date(),
      changeFrequency: "daily",
      priority:        0.9,
    },
    {
      url:             "https://cubosapiens.world/blog",
      lastModified:    new Date(),
      changeFrequency: "weekly",
      priority:        0.8,
    },
    {
      url:             "https://cubosapiens.world/about",
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.5,
    },
    {
      url:             "https://cubosapiens.world/contact",
      lastModified:    new Date(),
      changeFrequency: "monthly",
      priority:        0.5,
    },
    {
      url:             "https://cubosapiens.world/privacy",
      lastModified:    new Date(),
      changeFrequency: "yearly",
      priority:        0.3,
    },
    {
      url:             "https://cubosapiens.world/terms",
      lastModified:    new Date(),
      changeFrequency: "yearly",
      priority:        0.3,
    },
    ...toolPages,
    ...gamePages,
    ...blogPages,
  ]
}