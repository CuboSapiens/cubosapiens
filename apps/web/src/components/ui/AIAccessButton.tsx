"use client"

import Link from "next/link"
import { useState } from "react"
import type { ReactNode } from "react"
import AIUnavailableModal from "./AIUnavailableModal"

interface Props {
  href:           string
  label:          string
  icon?:          ReactNode
  className?:     string
  leftClassName?: string
  rightSlot?:     ReactNode
  hasLive?:       boolean
  showIcon?:      boolean
  onNavigate?:    () => void
}

export default function AIAccessButton({
  href,
  label,
  icon,
  className = "",
  leftClassName,
  rightSlot,
  hasLive = false,
  showIcon = true,
  onNavigate,
}: Props) {
  const [open, setOpen] = useState(false)

  const content = (
    <>
      <span className={leftClassName ?? "inline-flex items-center gap-2.5 min-w-0"}>
        {showIcon && icon && icon}
        <span>{label}</span>
      </span>
      {rightSlot}
    </>
  )

  if (!hasLive) {
    return (
      <>
        <button
          type="button"
          className={className}
          onClick={() => {
            onNavigate?.()
            setOpen(true)
          }}
        >
          {content}
        </button>
        <AIUnavailableModal open={open} onClose={() => setOpen(false)} />
      </>
    )
  }

  return (
    <Link href={href} className={className} onClick={() => onNavigate?.()}>
      {content}
    </Link>
  )
}

