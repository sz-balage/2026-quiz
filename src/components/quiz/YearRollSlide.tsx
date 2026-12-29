const years = [2026, 2025, 2024, 2023, 2022, 2021] as const;

export function YearRollSlide() {
  return (
    <div
      className="stage-glow flex h-full flex-col items-center justify-center p-[110px] text-center"
      aria-label="Öt év visszaszámolás, 2026-tól 2021-ig"
    >
      <p className="font-display text-[38px] font-semibold uppercase tracking-[0.3em] text-accent">
        Öt évvel vissza
      </p>
      <div className="mt-[34px] h-[260px] overflow-hidden">
        <div className="year-roll-strip">
          {years.map((year) => (
            <span
              key={year}
              aria-hidden="true"
              className="flex h-[260px] items-center justify-center font-display text-[250px] font-extrabold leading-none tracking-tight text-primary"
            >
              {year}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
