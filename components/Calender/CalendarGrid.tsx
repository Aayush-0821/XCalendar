"use client";

import { useColors } from "@/utils/useColors";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
  onPrev?: () => void;
  onNext?: () => void;
};

export default function CalendarGrid({
  currentMonth,
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  onPrev,
  onNext,
}: Props) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dates: (Date | null)[] = [];

  const colors = useColors();

  // Empty slots
  for (let i = 0; i < firstDay; i++) {
    dates.push(null);
  }

  // Actual dates
  for (let i = 1; i <= daysInMonth; i++) {
    dates.push(new Date(year, month, i));
  }

  const handleClick = (date: Date) => {
    if (!startDate) {
      setStartDate(date);
    } else if (!endDate) {
      if (date < startDate) {
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    } else {
      setStartDate(date);
      setEndDate(null);
    }
  };

  const isInRange = (date: Date) => {
    if (startDate && endDate) {
      return date >= startDate && date <= endDate;
    }
    return false;
  };

  const isSameDay = (d1: Date | null, d2: Date | null) => {
    if (!d1 || !d2) return false;
    return d1.toDateString() === d2.toDateString();
  };

  return (
    <div className="flex justify-center animate-smooth">
      <div className="w-full max-w-214">
        {/* MOBILE HEADER */}
        <div className="md:hidden mb-2">
          {/* NAV */}
          <div className="flex items-center justify-between mb-2">
            <button onClick={onPrev} className="p-2">
              <ChevronLeft className={`w-5 h-5 ${colors.text.primary}`} />
            </button>

            <button onClick={onNext} className="p-2">
              <ChevronRight className={`w-5 h-5 ${colors.text.primary}`} />
            </button>
          </div>

          {/* DAYS ROW */}
          <div className="grid grid-cols-7 gap-2 text-center text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className={`${colors.text.secondary}`}>
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* CALENDAR GRID */}
        <div
          className={`
          grid grid-cols-7 gap-2
          rounded-2xl
          ${colors.background.special}
          ${colors.text.primary}
        `}
        >
          {dates.map((date, idx) => (
            <div
              key={idx}
              onClick={() => date && handleClick(date)}
              className={`
                relative group
              h-10 flex items-center justify-center rounded cursor-pointer duration-400
              ${date ? "hover:bg-[#ea763f] hover:text-white" : ""}
              ${date && isInRange(date) && !isSameDay(date, startDate) && !isSameDay(date, endDate) ? colors.background.heroPrimaryFaded : ""}
              ${date && isSameDay(date, startDate) ? `${colors.background.heroPrimary} text-white` : ""}
    ${date && isSameDay(date, endDate) ? `${colors.background.heroPrimary} text-white` : ""}
            `}
            >
              {date ? date.getDate() : ""}
              {/* TOOLTIP */}
              {date && (
                <div className="absolute -top-8 scale-0 group-hover:scale-100 transition-transform duration-500">
                  <div className="bg-black text-white text-[10px] px-2 py-1 rounded shadow-md whitespace-nowrap">
                    Add notes
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
