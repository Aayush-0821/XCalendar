"use client";

import { useState, useEffect } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "../Notes/NotesPanel";
import HeroImage from "../Hero/HeroImage";
import { useColors } from "@/utils/useColors";
import MiniCalendar from "./MiniCalendar";
import CalendarSkeleton from "./CalendarSkeleton";
import HeroSkeleton from "../Hero/HeroSkeleton";
import NotesSkeleton from "../Notes/NotesSkeleton";
import MiniCalendarSkeleton from "./MiniCalendarSkeleton";

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [notes, setNotes] = useState("");

  const colors = useColors();

  const [direction, setDirection] = useState(0);

  const [loading, setLoading] = useState(true);

  const [monthLoading, setMonthLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200); // simulate load
    return () => clearTimeout(timer);
  }, []);

 const handlePrev = () => {
  setDirection(-1);
  setMonthLoading(true);

  setTimeout(() => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
    setMonthLoading(false);
  }, 300);
};

const handleNext = () => {
  setDirection(1);
  setMonthLoading(true);

  setTimeout(() => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
    setMonthLoading(false);
  }, 300);
};

  return (
    <div className={`p-4 min-h-screen  ${colors.background.primary}`}>
      {/* MAIN SINGLE CONTAINER */}
      <div
        className={`${colors.background.accent} min-h-screen rounded-2xl shadow-lg overflow-hidden`}
      >
        {/* INTERNAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:h-[calc(103vh-2rem)]">
          {/* LEFT SIDE (2/3) */}
          <div className="lg:col-span-2 flex flex-col">
            {/* HERO */}
            <div className="relative h-66 md:h-94 overflow-hidden">
              {loading || monthLoading ? (
                <HeroSkeleton />
              ) : (
                <HeroImage
                  currentMonth={currentMonth}
                  setCurrentMonth={setCurrentMonth}
                />
              )}
            </div>

            {/* MAIN CALENDAR */}
            <div className="p-4">
              {loading || monthLoading ? (
                <CalendarSkeleton />
              ) : (
                <>
                  <div className="hidden md:block">
                    <CalendarHeader onPrev={handlePrev} onNext={handleNext} />
                  </div>
                  <CalendarGrid
                    currentMonth={currentMonth}
                    startDate={startDate}
                    endDate={endDate}
                    setStartDate={setStartDate}
                    setEndDate={setEndDate}
                    onPrev={handlePrev}
                    onNext={handleNext}
                  />
                </>
              )}
            </div>
          </div>

          {/* RIGHT SIDE (1/3) */}
          <div className="flex flex-col h-full overflow-hidden min-h-0">
            {/* NOTES */}
            <div className="flex-1 min-h-0 overflow-hidden p-4 flex flex-col">
              {loading || monthLoading ? (
                <NotesSkeleton />
              ) : (
                <NotesPanel
                  startDate={startDate}
                  endDate={endDate}
                  currentMonth={currentMonth}
                />
              )}
            </div>

            {/* MINI CALENDAR */}
            <div className="hidden lg:block h-65 shrink-0 px-4 pb-4 pt-5">
              {loading || monthLoading ? (
                <MiniCalendarSkeleton />
              ) : (
                <MiniCalendar
                  currentMonth={currentMonth}
                  onNextMonth={handleNext}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
