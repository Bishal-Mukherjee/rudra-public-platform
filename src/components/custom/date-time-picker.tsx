import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

export interface DateTimePickerProps {
  value: Date | undefined
  onChange: (value: Date) => void
  invalid?: boolean
}

const timeSlots = Array.from({ length: 48 }, (_, index) => {
  const hours = Math.floor(index / 2)
  const minutes = index % 2 === 0 ? 0 : 30
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
})

export function DateTimePicker({ value, onChange, invalid }: DateTimePickerProps) {
  const today = new Date()
  const selectedTime = value ? format(value, "HH:mm") : null

  function handleDateSelect(date: Date | undefined) {
    if (!date) return
    const next = new Date(date)
    if (value) next.setHours(value.getHours(), value.getMinutes())
    onChange(next)
  }

  function handleTimeSelect(time: string) {
    const [hours, minutes] = time.split(":").map(Number)
    const next = value ? new Date(value) : new Date()
    next.setHours(hours, minutes, 0, 0)
    onChange(next)
  }

  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-[#E8E7E7] p-0 shadow-none ring-[#E8E7E7]",
        invalid && "border-destructive ring-destructive/20"
      )}
    >
      <CardContent className="p-0">
        <div className="flex max-sm:flex-col">
          <Calendar
            className="w-full sm:w-1/2 [&_[data-selected-single=true]]:bg-[#28537D] [&_[data-selected-single=true]]:text-white [&_[data-today]]:font-semibold [&_[data-today]]:text-[#46BBD4] [&_td]:aspect-auto [&_td]:h-8 [&_td>button]:aspect-auto [&_td>button]:h-8"
            classNames={{ root: "w-full" }}
            disabled={[{ after: today }]}
            mode="single"
            onSelect={handleDateSelect}
            selected={value}
            defaultMonth={value ?? today}
          />
          <div className="relative w-full max-sm:h-48 sm:w-1/2">
            <div className="absolute inset-0 bg-[#E8E7E7]/30 max-sm:border-t max-sm:border-[#E8E7E7]">
              <ScrollArea className="h-full sm:border-s sm:border-[#E8E7E7] py-3.5">
                <div className="space-y-3">
                  <div className="flex h-5 shrink-0 items-center px-6">
                    <p className="text-sm font-semibold text-[#28537D]">
                      {format(value ?? today, "EEEE, d")}
                    </p>
                  </div>
                  <div className="grid gap-1.5 px-5 max-sm:grid-cols-2">
                    {timeSlots.map((timeSlot) => (
                      <Button
                        className={cn(
                          "w-full cursor-pointer border font-medium transition-colors",
                          selectedTime === timeSlot
                            ? "border-[#28537D] bg-[#28537D] text-white hover:bg-[#28537D]/90 hover:text-white"
                            : "border-[#E8E7E7] bg-white text-[#28537D] hover:border-[#46BBD4] hover:bg-[#46BBD4]/10"
                        )}
                        key={timeSlot}
                        onClick={() => handleTimeSelect(timeSlot)}
                        size="sm"
                        type="button"
                        variant="outline"
                      >
                        {timeSlot}
                      </Button>
                    ))}
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
