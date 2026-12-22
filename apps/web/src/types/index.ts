export type ToolCategory =
  | "image"
  | "pdf"
  | "generator"
  | "text"
  | "converter"
  | "game"
  | "ai"

export interface FAQ {
  q: string;
  a: string;
}
export interface Tool {
  id:          number
  name:        string
  slug:        string
  description: string
  category:    ToolCategory
  icon:        string
  url:         string
  isLive:      boolean
  isFeatured:  boolean
  usageCount:  number
  order:       number
  createdAt:   string
  updatedAt: string
  releaseDate: string
  longDescription: string
  ratingCount:number
  faq: FAQ[]
  devices:string
  controls:string
  contributorId:number
}
export interface Games{
  id:          number
  name:        string
  slug:        string
  description: string
  genre:    ToolCategory
  icon:        string
  url:         string
  isLive:      boolean
  isFeatured:  boolean
  playCount:  number
  order:       number
  createdAt:   string
  updatedAt: string
  releaseDate: string
  longDescription: string
  ratingCount:number
  faq: FAQ[]
  devices:string
  controls:string
  contributorId:number
}

export type BlogTag =
  | "platform"
  | "tools"
  | "games"
  | "ai"
  | "guides"
  | "technical"
  | "oss"
  | "general"

export interface BlogHeading {
  id:    string
  text:  string
  level: 2 | 3
}

export interface BlogPostMeta {
  slug:           string
  title:          string
  description:    string
  author:         string
  authorGithub:   string | null
  date:           string
  updatedDate:    string | null
  category:       BlogTag
  tags:           BlogTag[]
  keywords:       string[]
  featured:       boolean
  coverImage:     string | null
  relatedTools:   string[]
  relatedGames:   string[]
  readingTimeMin: number
  wordCount:      number
  headings:       BlogHeading[]
}

export interface BlogPost extends BlogPostMeta {
  html: string
}

export interface ApiResponse<T> {
  success: boolean
  data:    T | null
  error:   string | null
}

export interface CounterResponse {
  success:   boolean
  visits:    number
  downloads: number
}