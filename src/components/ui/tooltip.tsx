import * as React from "react"
import type { UseRenderRenderProp } from "@base-ui/react/use-render"
import { cn } from "@/lib/utils"

const TooltipContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void } | null>(null)

const Tooltip = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = React.useState(false)
  return <TooltipContext.Provider value={{ open, setOpen }}>{children}</TooltipContext.Provider>
}

interface TooltipTriggerProps extends React.HTMLAttributes<HTMLSpanElement> {
  render?: UseRenderRenderProp | undefined
}

const TooltipTrigger = React.forwardRef<HTMLSpanElement, TooltipTriggerProps>(
  ({ children, render: _render, ...props }, ref) => {
    const ctx = React.useContext(TooltipContext)
    return (
      <span
        ref={ref}
        onMouseEnter={() => ctx?.setOpen(true)}
        onMouseLeave={() => ctx?.setOpen(false)}
        {...props}
      >
        {children}
      </span>
    )
  }
)
TooltipTrigger.displayName = "TooltipTrigger"

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  hidden?: boolean
}

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, children, side: _side, align: _align, hidden, ...props }, ref) => {
    const ctx = React.useContext(TooltipContext)
    if (!ctx?.open || hidden) return null
    return (
      <div
        ref={ref}
        className={cn(
          "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
TooltipContent.displayName = "TooltipContent"

export { Tooltip, TooltipTrigger, TooltipContent }
