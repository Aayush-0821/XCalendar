export default function MiniCalendarSkeleton() {
  return (
    <div className="hidden lg:flex h-full flex-col animate-pulse">
      <div className="h-full flex flex-col rounded-xl bg-white/5 p-3 border border-white/10">
        
        {/* HEADER */}
        <div className="h-4 w-32 bg-white/10 rounded mb-3" />

        {/* DAYS */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-3 bg-white/10 rounded" />
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-7 gap-1 flex-1">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="h-6 bg-white/10 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}