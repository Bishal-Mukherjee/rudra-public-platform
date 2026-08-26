import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

export interface CounterProps extends Omit<
  React.ComponentProps<"div">,
  "onChange"
> {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
}

function Counter({
  value,
  defaultValue = 0,
  onValueChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  disabled,
  className,
  ...props
}: CounterProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const currentValue = isControlled ? value : internalValue

  const setValue = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next))
    if (!isControlled) setInternalValue(clamped)
    onValueChange?.(clamped)
  }

  const canDecrement = !disabled && currentValue - step >= min
  const canIncrement = !disabled && currentValue + step <= max

  return (
    <div
      data-slot="quantity-counter"
      className={cn(
        "inline-flex items-center gap-3 rounded-full bg-[#E8E7E7] p-1.5",
        className
      )}
      {...props}
    >
      <button
        type="button"
        data-slot="quantity-counter-decrement"
        aria-label="Decrease value"
        disabled={!canDecrement}
        onClick={() => setValue(currentValue - step)}
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-white/80 disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus className="size-4" strokeWidth={2.5} />
      </button>

      <span
        data-slot="quantity-counter-value"
        className="min-w-6 text-center text-base font-bold text-[#28537D] tabular-nums"
      >
        {currentValue}
      </span>

      <button
        type="button"
        data-slot="quantity-counter-increment"
        aria-label="Increase value"
        disabled={!canIncrement}
        onClick={() => setValue(currentValue + step)}
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition-colors hover:bg-white/80 disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus className="size-4" strokeWidth={2.5} />
      </button>
    </div>
  )
}

export { Counter }
