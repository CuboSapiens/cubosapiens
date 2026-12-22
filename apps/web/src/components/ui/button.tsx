import * as React from "react"
import { cn } from "@/lib/utils"

type ButtonVariant = "default" | "brand" | "secondary" | "outline" | "ghost" | "link"
type ButtonSize    = "sm" | "md" | "lg" | "icon"

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default:
    "bg-white/10 text-white border border-white/15 hover:bg-white/15 hover:border-white/25",
  brand:
    "bg-[#C1FF72] text-black font-bold border border-[#C1FF72] hover:bg-[#b0f55c] shadow-[0_6px_24px_rgba(193,255,114,0.22)]",
  secondary:
    "bg-[#161616] text-white border border-white/12 hover:bg-[#1f1f1f] hover:border-white/20",
  outline:
    "bg-transparent text-white/90 border border-white/15 hover:border-[#C1FF72]/60 hover:text-[#C1FF72] hover:bg-[#C1FF72]/5",
  ghost:
    "bg-transparent text-white/75 border border-transparent hover:bg-white/8 hover:text-white",
  link:
    "bg-transparent text-[#C1FF72] underline-offset-4 hover:underline border-transparent p-0 h-auto",
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm:   "h-8 px-3 text-xs rounded-lg gap-1.5",
  md:   "h-10 px-4 text-sm rounded-xl gap-2",
  lg:   "h-11 px-6 text-sm rounded-xl gap-2.5",
  icon: "h-9 w-9 p-0 rounded-xl justify-center",
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?:    ButtonSize
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer select-none disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1FF72]/60",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    />
  )
)

Button.displayName = "Button"
