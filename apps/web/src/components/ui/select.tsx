"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface SelectContextValue {
  value:         string
  labels:        Record<string, string>
  registerLabel: (val: string, label: string) => void
  onSelect:      (val: string) => void
  open:          boolean
  setOpen:       React.Dispatch<React.SetStateAction<boolean>>
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

function useSelectContext() {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error("Select subcomponents must be used inside <Select>")
  return ctx
}

export function Select({
  value,
  onValueChange,
  children,
  className,
}: {
  value:         string
  onValueChange: (val: string) => void
  children:      React.ReactNode
  className?:    string
}) {
  const [open, setOpen]     = React.useState(false)
  const [labels, setLabels] = React.useState<Record<string, string>>({})
  const containerRef        = React.useRef<HTMLDivElement>(null)

  const registerLabel = React.useCallback((val: string, label: string) => {
    setLabels(prev => (prev[val] === label ? prev : { ...prev, [val]: label }))
  }, [])

  const onSelect = React.useCallback(
    (val: string) => {
      onValueChange(val)
      setOpen(false)
    },
    [onValueChange]
  )

  React.useEffect(() => {
    if (!open) return

    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [open])

  return (
    <SelectContext.Provider
      value={{
        value,
        labels,
        registerLabel,
        onSelect,
        open,
        setOpen,
      }}
    >
      <div ref={containerRef} className={cn("relative inline-block", className)}>
        {children}
      </div>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { open, setOpen } = useSelectContext()

  return (
    <button
      type="button"
      role="combobox"
      aria-controls="select-listbox"
      aria-expanded={open}
      onClick={() => setOpen(prev => !prev)}
      className={cn(
        "inline-flex h-10 min-w-[160px] items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-xs font-semibold text-white/90 transition-colors hover:border-white/25 hover:bg-white/[0.07] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C1FF72]/60",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <ChevronDown
        className={cn(
          "h-3.5 w-3.5 text-white/50 transition-transform duration-150 shrink-0",
          open && "rotate-180"
        )}
      />
    </button>
  )
}

export function SelectValue({ placeholder = "Select..." }: { placeholder?: string }) {
  const { value, labels } = useSelectContext()
  return <span>{labels[value] || value || placeholder}</span>
}

export function SelectContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { open } = useSelectContext()

  return (
    <div
      id="select-listbox"
      role="listbox"
      hidden={!open}
      className={cn(
        "absolute right-0 z-50 mt-2 max-h-64 min-w-[180px] overflow-y-auto rounded-2xl border border-white/14 bg-[#0e0e11]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl",
        !open && "hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function SelectItem({
  value,
  label,
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  value:  string
  label?: string
}) {
  const { value: current, onSelect, registerLabel } = useSelectContext()
  const resolvedLabel = label ?? (typeof children === "string" ? children : value)
  const selected      = current === value

  React.useEffect(() => {
    registerLabel(value, resolvedLabel)
  }, [registerLabel, value, resolvedLabel])

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={() => onSelect(value)}
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
        selected
          ? "bg-[#C1FF72]/15 text-[#C1FF72] font-semibold"
          : "text-white/75 hover:bg-white/[0.06] hover:text-white",
        className
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#C1FF72]" />}
    </button>
  )
}
