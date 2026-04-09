export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f0f0f]">
      
      {/* Loader Wrapper */}
      <div className="relative flex items-center justify-center">
        
        {/* Outer Ring */}
        <div className="w-16 h-16 rounded-full border-4 border-white/10" />

        {/* Animated Spinner */}
        <div className="absolute w-16 h-16 rounded-full border-4 border-transparent border-t-orange-500 border-r-orange-400 animate-spin" />

      </div>

    </div>
  );
}