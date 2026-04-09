"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useColors } from "@/utils/useColors";

type Props = {
  onPrev: () => void;
  onNext: () => void;
};

export default function CalendarHeader({ onPrev, onNext }: Props) {
  const colors = useColors();

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayIndex = new Date().getDay();

  return (
    <div className="mb-4 px-4 flex items-center justify-between">

      {/* LEFT BUTTON */}
      <button
        onClick={onPrev}
        className="
          group relative p-2 rounded-lg
          transition-all duration-300
          hover:scale-110 active:scale-95 cursor-pointer
        "
      >
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 bg-linear-to-r from-orange-500/20 to-pink-500/20 blur-sm"></div>

        <ChevronLeft className={`relative z-10 w-5 h-5 ${colors.text.primary}`} />
      </button>

      {/* CENTER (DAYS) */}
      <div className="w-full max-w-215">
        <div className="grid grid-cols-7 gap-0 text-center text-sm font-medium">
          {days.map((day, i) => (
            <div
              key={day}
              className={`
                py-1
                ${colors.text.secondary}
                ${i === todayIndex ? "underline underline-offset-4 text-white" : ""}
              `}
            >
              {day}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT BUTTON */}
      <button
        onClick={onNext}
        className="
          group relative p-2 rounded-lg
          transition-all duration-300
          hover:scale-110 active:scale-95 cursor-pointer
        "
      >
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300 bg-linear-to-r from-orange-500/20 to-pink-500/20 blur-sm"></div>

        <ChevronRight className={`relative z-10 w-5 h-5 ${colors.text.primary}`} />
      </button>

    </div>
  );
}
