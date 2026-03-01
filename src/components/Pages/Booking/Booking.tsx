"use client";

import type React from "react";
import { useState } from "react";
import { BookingSummary } from "@/components/Pages/Booking/Form/BookingSummary";
import { CalendarSection } from "@/components/Pages/Booking/Calendar/calendar-section";
import { TimeSlotsSection } from "@/components/Pages/Booking/Calendar/time-slots-section";
import { BookingForm } from "@/components/Pages/Booking/Form/BookingForm";
import {
  timeSlots12h,
  timeSlots24h,
  getFormattedTimeRange,
  getFullDateString,
} from "@/lib/time-utils";
import type { BookingFormData } from "@/lib/booking-types";
import Image from "next/image";
import { toast } from "sonner";
import { NotificationDialog } from "@/components/Common/NotificationDialog/NotificationDialog";

const Booking: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [currentView, setCurrentView] = useState<"calendar" | "form">(
    "calendar"
  );
  const [timeFormat, setTimeFormat] = useState<"12h" | "24h">("12h");
  const [currentMonth, setCurrentMonth] = useState<number>(10);
  const [currentYear, setCurrentYear] = useState<number>(2025);

  const [dialog, setDialog] = useState<{
    result: "SUCCESS" | "FAILURE" | null;
    desc?: string;
  }>({ result: null });

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const timeSlots = timeFormat === "12h" ? timeSlots12h : timeSlots24h;
  const timeRange = getFormattedTimeRange(selectedTime, timeFormat);
  const fullDateString = getFullDateString(
    selectedDate,
    currentMonth,
    currentYear,
    monthNames
  );

  const handleDateSelect = (date: number | null) => {
    if (date) {
      setSelectedDate(date);
      setSelectedTime("");
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setCurrentView("form");
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDate(null);
    setSelectedTime("");
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDate(null);
    setSelectedTime("");
  };

  const handleFormSubmit = async (data: BookingFormData) => {
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to save booking");

      const result = await response.json();
      console.log("Booking saved:", result);
      // alert("✅ Booking submitted successfully! Check console for details.");

      toast("Event has been created", {
        description: fullDateString,
      });

      // setDialog({
      //   result: "SUCCESS",
      //   desc: "Created successfully!",
      // });

      // Reset form
      setSelectedDate(null);
      setSelectedTime("");
      setCurrentView("calendar");
    } catch (error) {
      console.error("Submit error:", error);
      // alert("❌ Failed to save booking. Please try again.");

      toast("Failed to save booking. Please try again.");
    }
  };

  if (dialog.result) {
    return (
      <NotificationDialog
        result={dialog.result}
        desc={dialog.desc}
        onClose={() => setDialog({ result: null })}
      />
    );
  }

  if (currentView === "form") {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
          <div className="w-[40rem] h-[80rem] -translate-y-[300px] absolute right-0 top-0 rotate-45 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,hsla(0,0%,100%,.12)_0,hsla(0,0%,100%,.06)_40%,hsla(0,0%,100%,.02)_70%,transparent_100%)]" />
        </div>

        <div className="absolute left-[20%] md:left-[30%] top-96 md:top-60">
          <img
            src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%283%29.png"
            alt="Decorative spinning geometric shape"
            loading="lazy"
            className="w-24 h-24 animate-spin-slow"
          />
        </div>

        <div className="absolute right-[35%] md:right-[20%] top-230 md:top-150">
          <img
            src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%2819%29.png"
            alt="Decorative geometric element"
            loading="lazy"
            className="w-36"
          />
        </div>

        <div className="max-w-6xl mx-auto p-8 relative z-10 mt-20">
          <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            See Saleszium in action
          </h1>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Reserve a time slot below, then complete the form to tell us a bit
            more about yourself. We look forward to showing how Saleszium can help
            your business.
          </p>

          <div className="backdrop-blur-sm bg-white/5 rounded-2xl shadow-2xl overflow-hidden border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <BookingSummary
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                timeRange={timeRange}
                fullDateString={fullDateString}
              />
              <BookingForm
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                fullDateString={fullDateString}
                timeRange={timeRange}
                monthName={monthNames[currentMonth]}
                year={currentYear}
                onSubmit={handleFormSubmit}
                onBack={() => setCurrentView("calendar")}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
        <div className="w-[40rem] h-[80rem] -translate-y-[300px] absolute right-0 top-0 rotate-45 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,hsla(0,0%,100%,.12)_0,hsla(0,0%,100%,.06)_40%,hsla(0,0%,100%,.02)_70%,transparent_100%)]" />
      </div>

      {/* https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%2819%29.png */}

      <div className="absolute left-[20%] md:left-[30%] top-96 md:top-60">
        <img
          src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%283%29.png"
          alt="Decorative spinning geometric shape"
          loading="lazy"
          className="w-24 h-24 animate-spin-slow"
        />
      </div>

      <div className="absolute right-[35%] md:right-[20%] top-230 md:top-150">
        <img
          src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Untitled%20design%20%2819%29.png"
          alt="Decorative geometric element"
          loading="lazy"
          className="w-36"
        />
      </div>

      <div className="max-w-6xl mx-auto p-8 relative z-10 mt-20">
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          See Saleszium in action
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg">
          Reserve a time slot below, then complete the form to tell us a bit
          more about yourself. We look forward to showing how Saleszium can help
          your business.
        </p>

        <div className="backdrop-blur-sm bg-white/5 rounded-2xl h-full shadow-2xl overflow-hidden border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Left Sidebar */}
            <div className="p-6 bg-white/5 border-r border-white/10">
              <div className="flex flex-col items-start gap-3 mb-6">
                <Image
                  src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark.png"
                  alt=""
                  width={40}
                  height={40}
                />
                <div>
                  <p className="text-sm text-gray-400">Team from Saleszium</p>
                  <h2 className="text-xl font-semibold mt-1 text-white">
                    Find a time to meet with Saleszium
                  </h2>
                  <p className="text-sm text-gray-400 mt-2">
                    A quick chat to learn more about your needs and to demo
                    Saleszium's abilities.
                  </p>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <CalendarSection
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedDate={selectedDate}
              monthNames={monthNames}
              onDateSelect={handleDateSelect}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />

            {/* Time Slots */}
            <TimeSlotsSection
              selectedDate={selectedDate}
              selectedDateDay={selectedDate}
              timeSlots={timeSlots}
              timeFormat={timeFormat}
              onTimeSelect={handleTimeSelect}
              onTimeFormatChange={setTimeFormat}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
