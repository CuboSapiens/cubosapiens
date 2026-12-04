"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface DropdownContextValue {
  open:       boolean
  setOpen:    React.Dispatch<React.SetStateAction<boolean>>
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null)

function useDropdownContext() {
  const ctx = React.useContext(DropdownContext)
  if (!ctx) throw new Error("DropdownMenu subcomponents must be used inside <DropdownMenu>")
  return ctx
}

export function DropdownMenu({
  children,
  className,
}: {
  children:   React.ReactNode
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const containerRef    = React.useRef<HTMLDivElement>(null)
  const triggerRef      = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (!open) return

    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [open])

  return (
    <DropdownContext.Provider value={{ open, setOpen, triggerRef }}>
      <div ref={containerRef} className={cn("relative inline-block", className)}>
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

export function DropdownMenuTrigger({
  className,
  children,
  onClick,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen, triggerRef } = useDropdownContext()

  return (
    <button
      ref={triggerRef}
      type="button"
      aria-haspopup="menu"
      aria-expanded={open}
      onClick={e => {
        setOpen(prev => !prev)
        onClick?.(e)
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/85 transition-colors hover:border-white/25 hover:bg-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1FF72]/60",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export function DropdownMenuContent({
  align = "end",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { align?: "start" | "end" }) {
  const { open } = useDropdownContext()
  if (!open) return null

  return (
    <div
      role="menu"
      className={cn(
        "absolute z-50 mt-2 min-w-[200px] rounded-2xl border border-white/14 bg-[#0e0e11]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl",
        align === "end" ? "right-0" : "left-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function DropdownMenuLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/40 font-mono", className)}
      {...props}
    />
  )
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("my-1 h-px bg-white/10", className)} {...props} />
}

export function DropdownMenuItem({
  className,
  onClick,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { setOpen } = useDropdownContext()

  return (
    <button
      type="button"
      role="menuitem"
      onClick={e => {
        onClick?.(e)
        setOpen(false)
      }}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-white/80 transition-colors hover:bg-[#C1FF72]/12 hover:text-[#C1FF72] cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
