import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?:  React.ReactNode
  rightSlot?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, leftIcon, rightSlot, ...props }, ref) => (
    <div className="relative flex items-center w-full">
      {leftIcon && (
        <span className="pointer-events-none absolute left-3.5 flex items-center text-white/45">
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#C1FF72] focus:bg-white/[0.06] disabled:opacity-50",
          leftIcon && "pl-10",
          rightSlot && "pr-10",
          className
        )}
        {...props}
      />
      {rightSlot && (
        <span className="absolute right-2.5 flex items-center">{rightSlot}</span>
      )}
    </div>
  )
)

Input.displayName = "Input"
