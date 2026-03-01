"use client";
import { Calendar, Clock, CheckSquare, Video, Globe } from "lucide-react";
import Image from "next/image";

interface BookingSummaryProps {
  selectedDate: number | null;
  selectedTime: string;
  timeRange: string;
  fullDateString: string;
}

export function BookingSummary({
  selectedDate,
  selectedTime,
  timeRange,
  fullDateString,
}: BookingSummaryProps) {
  return (
    <div className="p-8 bg-white/5 border-r border-white/10">
      <div className="flex flex-col items-start gap-3 mb-6">
        <Image
          src="https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark.png"
          alt="Saleszium logo"
          width={40}
          height={40}
        />
        <div>
          <p className="text-sm text-gray-400">Team from Saleszium</p>
          <h2 className="text-xl font-semibold mt-1 text-white">
            Find a time to meet with Saleszium
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            A quick chat to learn more about your needs and to demo Saleszium's
            abilities.
          </p>
        </div>
      </div>

      <div className="space-y-3 text-sm text-gray-300">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-blue-400" />
          <span>{fullDateString}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          <span>{timeRange}</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-blue-400" />
          <span>Requires confirmation</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          <span>30m</span>
        </div>
        <div className="flex items-center gap-2">
          <Video className="w-4 h-4 text-green-400" />
          <span>Google Meet</span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span>Asia/Kolkata</span>
        </div>
      </div>
    </div>
  );
}
