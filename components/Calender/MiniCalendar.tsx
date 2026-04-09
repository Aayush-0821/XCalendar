"use client";

import { useMemo } from "react";
import { useColors } from "@/utils/useColors";

type Props = {
  currentMonth: Date;
  onNextMonth: () => void;
};

export default function MiniCalendar({ currentMonth, onNextMonth }: Props) {
  const colors = useColors();

  const nextMonth = useMemo(() => {
    return new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
  }, [currentMonth]);

  const daysInMonth = new Date(
    nextMonth.getFullYear(),
    nextMonth.getMonth() + 1,
    0,
  ).getDate();

  const firstDay = new Date(
    nextMonth.getFullYear(),
    nextMonth.getMonth(),
    1,
  ).getDay();

  const daysArray = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="hidden lg:flex h-full flex-col animate-smooth">

      <div className="h-full flex flex-col rounded-xl bg-white/5 backdrop-blur-sm p-3 border border-white/10 shadow-inner">
        {/* HEADER */}
        <button
          onClick={onNextMonth}
          className="
      text-sm font-semibold text-white mb-2
      hover:opacity-80 transition-all duration-200 cursor-pointer
    "
        >
          {nextMonth.toLocaleString("default", { month: "long" })}{" "}
          {nextMonth.getFullYear()}
        </button>

        {/* DAYS */}
        <div className="grid grid-cols-7 text-[10px] mb-1 text-white/50">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center">
              {d}
            </div>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-7 gap-1 text-[11px] flex-1 text-white">
          {daysArray.map((day, i) => (
            <div
              key={i}
              className={`
          flex items-center justify-center rounded-md
          ${day ? "hover:bg-white/10 hover:scale-105 cursor-pointer" : ""}
          transition-all duration-150
        `}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
