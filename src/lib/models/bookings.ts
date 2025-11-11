import mongoose, { Schema, type Document } from "mongoose"

export interface IBooking extends Document {
  fullName: string
  email: string
  phone?: string
  company: string
  website: string
  usageType: string[]
  questions: string
  hearAbout: string
  comments?: string
  date: string
  time: string
  timeRange: string
  day: number
  monthName: string
  year: number
  createdAt: Date
  status: string
}

const bookingSchema = new Schema<IBooking>({
  fullName: {
    type: String,
    required: [true, "Full name is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  phone: {
    type: String,
  },
  company: {
    type: String,
    required: [true, "Company name is required"],
  },
  website: {
    type: String,
    required: [true, "Website is required"],
  },
  usageType: {
    type: [String],
    required: [true, "Usage type is required"],
  },
  questions: {
    type: String,
    required: [true, "Questions are required"],
  },
  hearAbout: {
    type: String,
    required: [true, "How you heard about us is required"],
  },
  comments: {
    type: String,
  },
  date: {
    type: String,
    required: [true, "Date is required"],
  },
  time: {
    type: String,
    required: [true, "Time is required"],
  },
  timeRange: {
    type: String,
    required: [true, "Time range is required"],
  },
  day: {
    type: Number,
    required: true,
  },
  monthName: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    default: "pending",
    enum: ["pending", "confirmed", "cancelled"],
  },
})

// Delete the cached model if it exists to ensure fresh schema
if (mongoose.models.Booking) {
  delete mongoose.models.Booking
}

export const Booking = mongoose.model<IBooking>("Booking", bookingSchema)