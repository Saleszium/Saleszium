"use client"

import { useState } from "react"
import { bookingSchema, type BookingFormData } from "@/lib/booking-types"
import { z } from "zod"

interface BookingFormProps {
  selectedDate: number | null
  selectedTime: string
  fullDateString: string
  timeRange: string
  monthName: string
  year: number
  onSubmit: (data: BookingFormData) => Promise<void>
  onBack: () => void
}

export function BookingForm({
  selectedDate,
  selectedTime,
  fullDateString,
  timeRange,
  monthName,
  year,
  onSubmit,
  onBack,
}: BookingFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    usageType: [],
    comments: "",
    questions: "",
    hearAbout: "",
    date: fullDateString,
    time: selectedTime,
    timeRange: timeRange,
    day: selectedDate || 0,
    monthName: monthName,
    year: year,
  })

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      usageType: prev.usageType.includes(value)
        ? prev.usageType.filter((item) => item !== value)
        : [...prev.usageType, value],
    }))
    if (errors.usageType) {
      setErrors((prev) => ({ ...prev, usageType: "" }))
    }
  }

  const handleInputChange = (field: keyof BookingFormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      const validatedData = bookingSchema.parse(formData)
      await onSubmit(validatedData)
      setErrors({})
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {}
        error.issues.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message
          }
        })
        setErrors(newErrors)
        console.error("Validation Errors:", newErrors)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="p-8">
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Your Full Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange("fullName", e.target.value)}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Your Email Address <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">Your Phone Number</label>
          <div className="flex gap-2">
            <select className="px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option className="bg-gray-900">🇮🇳 +91</option>
            </select>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Company Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => handleInputChange("company", e.target.value)}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Website URL <span className="text-red-400">*</span>
          </label>
          <input
            type="url"
            value={formData.website}
            onChange={(e) => handleInputChange("website", e.target.value)}
            placeholder="https://example.com"
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.website && <p className="text-red-400 text-xs mt-1">{errors.website}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 text-gray-200">
            How are you planning to use Saleszium? <span className="text-red-400">*</span>
          </label>
          <div className="space-y-2">
            {[
              "For customer support (of your own company)",
              "As an agency",
              "Whitelabel Solution",
              "Custom AI chatbot development",
              "Other (include details below)",
            ].map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer text-gray-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={formData.usageType.includes(option)}
                  onChange={() => handleCheckboxChange(option)}
                  className="w-4 h-4 text-blue-600 bg-white/5 border-white/20 rounded focus:ring-blue-500"
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </div>
          {errors.usageType && <p className="text-red-400 text-xs mt-1">{errors.usageType}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Additional comments about your business and objectives:
          </label>
          <textarea
            value={formData.comments}
            onChange={(e) => handleInputChange("comments", e.target.value)}
            placeholder="Please share anything that will help prepare for our meeting."
            rows={3}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            Questions we can answer during the demo: <span className="text-red-400">*</span>
          </label>
          <textarea
            value={formData.questions}
            onChange={(e) => handleInputChange("questions", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.questions && <p className="text-red-400 text-xs mt-1">{errors.questions}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5 text-gray-200">
            How did you hear about Saleszium? <span className="text-red-400">*</span>
          </label>
          <textarea
            value={formData.hearAbout}
            onChange={(e) => handleInputChange("hearAbout", e.target.value)}
            rows={3}
            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.hearAbout && <p className="text-red-400 text-xs mt-1">{errors.hearAbout}</p>}
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={onBack}
            className="px-6 py-2 text-gray-300 hover:bg-white/10 rounded-md border border-white/10 transition-all"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 px-6 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-all disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  )
}
