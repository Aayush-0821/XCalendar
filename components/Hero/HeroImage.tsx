import { monthImages } from "@/utils/monthImages";
import { useColors } from "@/utils/useColors";

type HeroImageProps = {
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
};

export default function HeroImage({
  currentMonth,
  setCurrentMonth,
}: HeroImageProps) {
  const imageSrc = monthImages[currentMonth.getMonth()];

  const handlePrev = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  const handleNext = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  const colors = useColors();

  return (
    <div className="relative w-full h-94 overflow-hidden animate-smooth">
      {/* IMAGE */}
      <img
        src={imageSrc}
        alt="Month Theme"
        className="w-full h-full object-cover rounded-br-2xl"
      />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0" />

      {/* TOP NAV (ARROWS) */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center"></div>

      {/* MONTH + YEAR (MAIN DESIGN PART) */}
      <div className={`absolute inset-0 flex items-center justify-center  text-center ${colors.text.primary} font-fancy`}>
        <div
          key={currentMonth.toString()}
          className="flex flex-col items-center justify-center animate-fadeIn"
        >
          <p className="text-sm md:text-2xl tracking-[0.4em] text-bold opacity-80">
            {currentMonth.getFullYear()}
          </p>

          <h1 className="text-5xl md:text-9xl font-bold tracking-wide">
            {currentMonth.toLocaleString("default", { month: "long" })}
          </h1>
        </div>
      </div>
    </div>
  );
}
