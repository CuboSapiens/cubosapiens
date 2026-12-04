"use client"

import Link from "next/link"
import HomeArcadeCard from "@/components/home/HomeArcadeCard"
import type { Games } from "@/types"

interface GameCardProps {
  game:  Games
  index: number
}

export default function GameCard({ game, index }: GameCardProps) {
  if (!game.isLive) return null
  return <HomeArcadeCard kind="game" item={game} index={index} />
}

export function GameSeeMoreCard({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href}>
      <div className="see-more-card">
        <span className="see-more-arrow">→</span>
        <p className="see-more-label">{label}</p>
      </div>
    </Link>
  )
}
