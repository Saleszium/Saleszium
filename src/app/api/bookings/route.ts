import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/mongodb"
import { Booking } from "@/lib/models/bookings"

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()

    const booking = await Booking.create(body)

    return NextResponse.json(
      {
        success: true,
        message: "Booking saved successfully",
        bookingId: booking._id,
      },
      { status: 201 },
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("Booking error:", errorMessage)

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save booking",
        error: errorMessage,
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  try {
    await connectDB()

    const bookings = await Booking.find({}).sort({ createdAt: -1 })

    return NextResponse.json({ success: true, data: bookings })
  } catch (error) {
    console.error("Fetch error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch bookings",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
