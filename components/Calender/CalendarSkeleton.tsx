export default function CalendarSkeleton() {
  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between mb-4">
        <div className="w-8 h-8 rounded skeleton" />
        <div className="w-8 h-8 rounded skeleton" />
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-4 rounded skeleton" />
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} className="h-10 rounded skeleton" />
        ))}
      </div>
    </div>
  );
}