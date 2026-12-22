import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { BlogTag } from "@/types"

export function cn(...inputs: ClassValue[])
{
  return twMerge(clsx(inputs))
}

// Format date

export function formatDate(iso: string): string {
  if (!iso) return ""
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return iso
  return parsed.toLocaleDateString("en-US", {
    year:  "numeric",
    month: "short",
    day:   "numeric",
  })
}

// Tag label map

export const TAG_LABELS: Record<BlogTag, string> = {
  platform:  "Platform",
  tools:     "Tools",
  games:     "Games",
  ai:        "AI",
  guides:    "Guides",
  technical: "Technical",
  oss:       "Open Source",
  general:   "General",
}

// Author initials (for avatar fallback)

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(n => n[0]?.toUpperCase() ?? "")
    .join("") || "CS"
}