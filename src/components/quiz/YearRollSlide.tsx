import { useEffect, useState } from "react";

const yearWidth = 380;

export function YearRollSlide({ fromYear, toYear }: { fromYear: number; toYear: number }) {
  const [currentYear, setCurrentYear] = useState(fromYear);
  const years = Array.from(
    { length: Math.max(1, fromYear - toYear + 5) },
    (_, index) => toYear - 2 + index,
  );
  const currentIndex = years.indexOf(currentYear);

  useEffect(() => {
    const yearSteps = Array.from(
      { length: Math.max(0, fromYear - toYear) },
      (_, index) => fromYear - index - 1,
    );
    const timers = yearSteps.map((year, index) =>
      window.setTimeout(() => setCurrentYear(year), 250 + index * 270),
    );
    return () => timers.forEach(window.clearTimeout);
  }, [fromYear, toYear]);

  return (
    <div className="stage-glow flex h-full flex-col items-center justify-center p-[110px]">
      <p className="font-display text-[38px] font-semibold uppercase tracking-[0.3em] text-accent">
        Öt évvel vissza
      </p>
      <div
        className="year-roll-viewport mt-[52px]"
        role="img"
        aria-label={`Visszaszámolás: ${fromYear}-ról ${toYear}-re, jelenleg ${currentYear}`}
      >
        <div
          className="year-roll-track"
          style={{ transform: `translate(-${currentIndex * yearWidth + yearWidth / 2}px, -50%)` }}
        >
          {years.map((year) => {
            const distance = Math.abs(year - currentYear);
            const emphasis =
              distance === 0
                ? "scale-100 text-primary"
                : distance === 1
                  ? "scale-90 text-foreground"
                  : "scale-75 text-muted-foreground";
            const opacity = distance === 0 ? 1 : distance === 1 ? 0.62 : distance === 2 ? 0.34 : 0.16;

            return (
              <span
                key={year}
                aria-hidden="true"
                className={`year-roll-year flex h-[380px] items-center justify-center font-display font-extrabold leading-none tracking-tight ${emphasis}`}
                style={{ opacity, fontSize: distance === 0 ? "210px" : "100px" }}
              >
                {year}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
