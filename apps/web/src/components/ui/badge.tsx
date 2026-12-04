import * as React from "react"
import { cn } from "@/lib/utils"

type BadgeVariant = "default" | "brand" | "live" | "soon" | "secondary" | "outline"

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:   "bg-white/10 text-white/85 border-white/15",
  brand:     "bg-[#C1FF72]/15 text-[#C1FF72] border-[#C1FF72]/35",
  live:      "bg-[#8ce349]/20 text-[#9dff44] border-[#7dff04]/55",
  soon:      "bg-white/5 text-white/40 border-white/10",
  secondary: "bg-[#1a1a24] text-indigo-300 border-indigo-400/25",
  outline:   "bg-transparent text-white/70 border-white/20",
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] text-[10px] font-bold leading-none uppercase tracking-wider font-mono whitespace-nowrap",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  )
}
