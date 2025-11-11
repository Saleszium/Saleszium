import { z } from "zod"

export const bookingSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().min(1, "Company name is required"),
  website: z.string().url("Invalid URL").min(1, "Website URL is required"),
  usageType: z.array(z.string()).min(1, "Please select at least one option"),
  comments: z.string().optional(),
  questions: z.string().min(1, "Please provide at least one question"),
  hearAbout: z.string().min(1, "Please tell us how you heard about us"),
  date: z.string(),
  time: z.string(),
  timeRange: z.string(),
  day: z.number(),
  monthName: z.string(),
  year: z.number(),
})

export type BookingFormData = z.infer<typeof bookingSchema>
