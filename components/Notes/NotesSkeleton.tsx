export default function NotesSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
      {/* LEFT */}
      <div className="flex flex-col gap-3">
        <div className="w-24 h-6 skeleton rounded" />
        <div className="w-full h-6 skeleton rounded" />
        <div className="w-full h-6 skeleton rounded" />
        <div className="w-full h-32 skeleton rounded" />
        <div className="w-20 h-8 skeleton rounded mt-2" />
      </div>

      {/* RIGHT */}
      <div className="flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-24 rounded skeleton" />
        ))}
      </div>
    </div>
  );
}