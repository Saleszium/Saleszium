"use client"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CalendarSectionProps {
  currentMonth: number
  currentYear: number
  selectedDate: number | null
  monthNames: string[]
  onDateSelect: (date: number | null) => void
  onPrevMonth: () => void
  onNextMonth: () => void
}

export function CalendarSection({
  currentMonth,
  currentYear,
  selectedDate,
  monthNames,
  onDateSelect,
  onPrevMonth,
  onNextMonth,
}: CalendarSectionProps) {
  const daysOfWeek = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]

  const generateCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay()
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1

    const days: Array<{ date: number | null }> = []

    for (let i = 0; i < adjustedFirstDay; i++) {
      days.push({ date: null })
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ date: i })
    }

    return days
  }

  const calendarDays = generateCalendarDays()

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onNextMonth}
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-xs font-medium text-gray-500 text-center py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, idx) => (
          <button
            key={idx}
            onClick={() => onDateSelect(day.date)}
            disabled={!day.date}
            className={`
              aspect-square flex items-center justify-center text-sm rounded-md transition-all
              ${!day.date ? "invisible" : ""}
              ${day.date === selectedDate ? "bg-blue-900 text-white" : "text-gray-300 hover:bg-white/10"}
            `}
          >
            {day.date}
          </button>
        ))}
      </div>
    </div>
  )
}
