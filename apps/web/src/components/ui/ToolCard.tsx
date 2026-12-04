"use client"

import Link from "next/link"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"
import type { Tool } from "@/types"

interface ToolCardProps {
  tool:  Tool
  index: number
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  if (!tool.isLive) return null
  return <HomeArcadeCard kind="tool" item={tool} index={index} />
}

export function SeeMoreCard({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href}>
      <div className="see-more-card">
        <span className="see-more-arrow">→</span>
        <p className="see-more-label">{label}</p>
      </div>
    </Link>
  )
}
