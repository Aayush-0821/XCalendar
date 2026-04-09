"use client";

import { useEffect, useState } from "react";
import { useColors } from "@/utils/useColors";
import { X } from "lucide-react";

type Note = {
  id: string;
  title: string;
  text: string;
  startDate: string;
  endDate: string;
};

type Props = {
  startDate: Date | null;
  endDate: Date | null;
  currentMonth: Date;
};

export default function NotesPanel({
  startDate,
  endDate,
  currentMonth,
}: Props) {
  const colors = useColors();

  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [customDate, setCustomDate] = useState("");
  const [page, setPage] = useState(0);
  const NOTES_PER_PAGE = 2;

  // LOAD
  useEffect(() => {
    const saved = localStorage.getItem("calendar-notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem("calendar-notes", JSON.stringify(notes));
  }, [notes]);

  const [dateError, setDateError] = useState("");

  const handleAdd = () => {
    if (!text) return;

    let baseDate: Date;

    if (customDate) {
      const parsed = new Date(customDate);

      if (isNaN(parsed.getTime())) {
        setDateError("Please enter a valid date");
        return;
      }

      baseDate = parsed;
    } else {
      baseDate = startDate
        ? new Date(startDate)
        : new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    }

    setDateError(""); // clear error

    const end = endDate ? new Date(endDate) : baseDate;

    const newNote: Note = {
      id: Date.now().toString(),
      title: title || "Untitled",
      text,
      startDate: baseDate.toISOString(),
      endDate: end.toISOString(),
    };

    setNotes((prev) => [newNote, ...prev]);

    setText("");
    setTitle("");
    setCustomDate("");
  };

  const handleDelete = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  // Filter notes for current month
  const currentMonthIndex = currentMonth.getMonth();
  const currentYear = currentMonth.getFullYear();

  const filteredNotes = notes.filter((note) => {
    const d = new Date(note.startDate);

    if (isNaN(d.getTime())) return false; // ✅ safety check

    return (
      d.getMonth() === currentMonthIndex && d.getFullYear() === currentYear
    );
  });

  const paginatedNotes = filteredNotes.slice(
    page * NOTES_PER_PAGE,
    page * NOTES_PER_PAGE + NOTES_PER_PAGE,
  );

  useEffect(() => {
    setPage(0);
  }, [currentMonth]);

  useEffect(() => {
    if (startDate) {
      if (endDate) {
        setCustomDate(
          `${startDate.toDateString()} → ${endDate.toDateString()}`,
        );
      } else {
        setCustomDate(startDate.toDateString());
      }
    }
  }, [startDate, endDate]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full min-h-0 animate-smooth">
      {/* LEFT SIDE (INPUT) */}
      <div className="flex flex-col gap-3">
        {/* BIG TITLE */}
        <h2
          className={`text-3xl font-bold ${colors.text.primary} notes-font
`}
        >
          NOTES
        </h2>
        {/* DATE FIELD */}
        <div className="flex flex-col gap-1">
          <label className={`text-xs ${colors.text.secondary}`}>Date</label>

          <input
            value={customDate}
            onChange={(e) => setCustomDate(e.target.value)}
            className={`
      bg-transparent outline-none text-sm
      border-b
      ${colors.text.primary}
      border-white/20 focus:border-white/50
      pb-1
    `}
          />
        </div>

        {/* TITLE FIELD */}
        <div className="flex flex-col gap-1">
          <label className={`text-xs ${colors.text.secondary}`}>Title</label>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`
      bg-transparent outline-none text-sm
      border-b
      ${colors.text.primary}
      border-white/20 focus:border-white/50
      pb-1
    `}
          />
        </div>

        {/* TEXT AREA */}
        <label className={`text-xs ${colors.text.secondary}`}>Note</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`resize-none outline-none text-sm
    bg-transparent
    ${colors.text.primary}
  `}
          style={{
            lineHeight: "24px",
            minHeight: "192px",
            backgroundImage: `
      repeating-linear-gradient(
        to bottom,
        transparent,
         transparent 22px,
      rgba(255,255,255,0.25) 23px,
      rgba(255,255,255,0.25) 24px
      )
    `,
    backgroundSize:"100% 24px",
          }}
        />

        <button
          onClick={handleAdd}
          className={`
    mt-2 px-3 py-1.5 rounded text-sm
    ${colors.background.heroPrimary}
    text-white cursor-pointer
  `}
        >
          Save
        </button>
      </div>

      {/* RIGHT SIDE (DISPLAY) */}
      <div className="flex flex-col h-full min-h-0 overflow-hidden">
        {filteredNotes.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <p className={`text-sm ${colors.text.secondary} animate-pulse`}>
              No notes for this month
            </p>
          </div>
        ) : (
          <>
            {/* NOTES SCROLL AREA */}
            <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-1 min-h-0 no-scrollbar">
              {paginatedNotes.map((note) => (
                <div
                  key={note.id}
                  className={`
              p-3 rounded-lg relative
              ${colors.background.special}
              ${colors.text.primary}
            `}
                >
                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="absolute top-2 right-2 text-red-400 hover:scale-110 transition"
                  >
                    <X size={14} className="cursor-pointer" />
                  </button>

                  {/* TITLE */}
                  <p className="font-semibold mb-1">{note.title}</p>

                  {/* DATE */}
                  <p className={`text-xs mb-2 ${colors.text.secondary}`}>
                    {new Date(note.startDate).toDateString()} →{" "}
                    {new Date(note.endDate).toDateString()}
                  </p>

                  {dateError && (
                    <p className="text-xs text-red-400">{dateError}</p>
                  )}

                  {/* CONTENT */}
                  <p className="text-sm whitespace-pre-line">{note.text}</p>
                </div>
              ))}
            </div>

            {/* PAGINATION (ALWAYS VISIBLE AT BOTTOM) */}
            {filteredNotes.length > 0 && (
              <div className="flex justify-between mt-3">
                {/* PREV */}
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 0))}
                  disabled={page === 0}
                  className={`
        px-3 py-1.5 text-xs rounded-lg
        transition-all duration-300
        ${colors.background.special}
        ${colors.text.primary}
        hover:scale-105 hover:-translate-y-px
        hover:shadow-md
        disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer
      `}
                >
                  Prev
                </button>

                {/* NEXT */}
                <button
                  onClick={() =>
                    setPage((p) =>
                      (p + 1) * NOTES_PER_PAGE < filteredNotes.length
                        ? p + 1
                        : p,
                    )
                  }
                  disabled={(page + 1) * NOTES_PER_PAGE >= filteredNotes.length}
                  className={`
        px-3 py-1.5 text-xs rounded-lg
        transition-all duration-300
        ${colors.background.heroPrimary}
        text-white
        hover:scale-105 hover:-translate-y-px
        hover:shadow-lg
        active:scale-95
        disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer
      `}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
