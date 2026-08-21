"use client"

interface TimeSlotsSectionProps {
  selectedDate: number | null
  selectedDateDay: number | null
  timeSlots: string[]
  timeFormat: "12h" | "24h"
  onTimeSelect: (time: string) => void
  onTimeFormatChange: (format: "12h" | "24h") => void
}

export function TimeSlotsSection({
  selectedDate,
  selectedDateDay,
  timeSlots,
  timeFormat,
  onTimeSelect,
  onTimeFormatChange,
}: TimeSlotsSectionProps) {
  const getDayName = (date: number | null) => {
    if (!date) return ""
    const dayIndex = new Date(new Date().getFullYear(), new Date().getMonth(), date).getDay()
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    return dayNames[dayIndex]
  }

  return (
    <div className="p-6 border-l border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white">
          {selectedDate ? `${getDayName(selectedDate)} ${selectedDate}` : "Select a date"}
        </h3>
        <div className="flex gap-1 text-xs">
          <button
            onClick={() => onTimeFormatChange("12h")}
            className={`px-2 py-1 rounded transition-all ${
              timeFormat === "12h" ? "bg-white/20 text-white" : "text-gray-400 hover:bg-white/10"
            }`}
          >
            12h
          </button>
          <button
            onClick={() => onTimeFormatChange("24h")}
            className={`px-2 py-1 rounded transition-all ${
              timeFormat === "24h" ? "bg-white/20 text-white" : "text-gray-400 hover:bg-white/10"
            }`}
          >
            24h
          </button>
        </div>
      </div>

      {!selectedDate ? (
        <div className="flex items-center justify-center h-64 text-gray-500 text-sm">Please select a date first</div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => onTimeSelect(time)}
              className="w-full px-4 py-2 text-sm border border-white/10 rounded-md hover:border-blue-900 hover:bg-blue-900/10 transition-all text-left text-gray-300 hover:text-white"
            >
              {time}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
