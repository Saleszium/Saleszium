export const timeSlots12h = [
  "10:00am",
  "10:30am",
  "11:00am",
  "11:30am",
  "12:00pm",
  "12:30pm",
  "1:00pm",
  "1:30pm",
  "2:00pm",
  "2:30pm",
  "3:00pm",
  "3:30pm",
  "4:00pm",
  "4:30pm",
  "5:00pm",
  "5:30pm",
  "6:00pm",
  "6:30pm",
  "7:00pm",
  "7:30pm",
  "8:00pm",
  "8:30pm",
  "9:00pm",
  "9:30pm",
  "10:00pm",
]

export const timeSlots24h = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
]

export const getFormattedTimeRange = (time: string, format: "12h" | "24h") => {
  if (format === "12h") {
    // Parse time like "3:00pm" or "3:30pm"
    const match = time.match(/(\d+):(\d+)(am|pm)/i)
    if (!match) return time

    let hour = Number.parseInt(match[1])
    const minute = match[2]
    const period = match[3].toLowerCase()

    // Convert to 24h for calculation
    if (period === "pm" && hour !== 12) hour += 12
    if (period === "am" && hour === 12) hour = 0

    // Calculate end time (30 minutes later)
    let endHour = hour
    let endMinute = Number.parseInt(minute) + 30

    if (endMinute >= 60) {
      endHour += 1
      endMinute = 0
    }

    // Convert back to 12h format
    const startHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    const endHour12 = endHour > 12 ? endHour - 12 : endHour === 0 ? 12 : endHour

    const startPeriod = hour < 12 ? "am" : "pm"
    const endPeriod = endHour < 12 ? "am" : "pm"

    return `${startHour}:${minute} ${startPeriod} - ${endHour12}:${endMinute.toString().padStart(2, "0")} ${endPeriod}`
  } else {
    // 24h format like "15:00"
    const match = time.match(/(\d+):(\d+)/)
    if (!match) return time

    const hour = Number.parseInt(match[1])
    const minute = match[2]

    // Calculate end time (30 minutes later)
    let endHour = hour
    let endMinute = Number.parseInt(minute) + 30

    if (endMinute >= 60) {
      endHour += 1
      endMinute = 0
    }

    return `${hour.toString().padStart(2, "0")}:${minute} - ${endHour.toString().padStart(2, "0")}:${endMinute.toString().padStart(2, "0")}`
  }
}

export const getFullDateString = (day: number | null, month: number, year: number, monthNames: string[]) => {
  if (!day) return ""
  const dayName = new Date(year, month, day).toLocaleDateString("en-US", { weekday: "long" })
  const monthName = monthNames[month]
  return `${dayName}, ${monthName} ${day}, ${year}`
}
