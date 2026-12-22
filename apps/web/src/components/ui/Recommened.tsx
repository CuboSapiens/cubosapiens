"use client"

import { useState } from "react"
import Image from "next/image"
import Link  from "next/link"
import { getFallbackIconClass } from "@/lib/icons"
import type { Games, Tool } from "@/types"

interface Props {
  recommended: (Tool | Games)[]
  isTool:      boolean
}

function RecommendedItem({ rec, isTool }: { rec: Tool | Games; isTool: boolean }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!rec.isLive) return null

  const href     = isTool ? `/tools/${rec.slug}` : `/games/${rec.slug}`
  const hasImage = !imgFailed && (rec.icon.endsWith(".png") || rec.icon.endsWith(".svg"))
  const faClass  = getFallbackIconClass(rec.slug, isTool ? "tool" : "game")

  return (
    <Link href={href} className="recommended-card">
      <div className="recommended-icon">
        {hasImage ? (
          <Image
            src={`/icons/${rec.icon}`}
            alt={rec.name}
            width={40}
            height={40}
            className="rounded-lg object-cover"
            onError={() => setImgFailed(true)}
            unoptimized
          />
        ) : (
          <i className={`${faClass} text-[#C1FF72] text-base`} aria-hidden="true" />
        )}
      </div>
      <div className="recommended-info">
        <p className="recommended-name">{rec.name}</p>
        <p className="recommended-desc">{rec.description}</p>
      </div>
    </Link>
  )
}

export default function Recommended({ recommended, isTool }: Props) {
  const liveItems = recommended.filter(rec => rec.isLive)

  return (
    <div className="recommended-list">
      {liveItems.map(rec => (
        <RecommendedItem key={rec.id} rec={rec} isTool={isTool} />
      ))}
    </div>
  )
}
