"use client"
import GameCard, { GameSeeMoreCard } from "@/components/ui/GameCard"
import type { Games }                from "@/types"

interface GameGridProps {
  games:        Games[]
  seeMoreHref:  string
  seeMoreLabel: string
  maxItems?:    number
}

export default function GameGrid({
  games,
  seeMoreHref,
  seeMoreLabel,
  maxItems = 11,
}: GameGridProps)
{
  const visible = games.filter(g => g.isLive).slice(0, maxItems)

  return (
    <div className="tool-grid">
      {visible.map((game, i) => (
        <GameCard key={game.id} game={game} index={i} />
      ))}
      <GameSeeMoreCard href={seeMoreHref} label={seeMoreLabel} />
    </div>
  )
}
