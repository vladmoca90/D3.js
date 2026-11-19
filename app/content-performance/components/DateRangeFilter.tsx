import { dateLabel } from "../content-performance-data";
import s from "../content-performance.module.css";

type DateRangeFilterProps = {
  days: number;
  startDate: string;
  endDate: string;
  onDaysChange: (days: number) => void;
};

export default function DateRangeFilter({
  days,
  startDate,
  endDate,
  onDaysChange,
}: DateRangeFilterProps) {
  return (
    <div
      className={`${s.filters} max-[761px]:items-start! max-[761px]:flex-col!`}
    >
      <div
        className={`${s.periods} rounded-[8px] [&_button]:border-0 [&_button]:rounded-[5px]`}
        aria-label="Date range"
      >
        {[7, 30, 90].map((n) => (
          <button
            key={n}
            aria-pressed={days === n}
            onClick={() => onDaysChange(n)}
          >
            Last {n} days
          </button>
        ))}
      </div>
      <span>
        {dateLabel(startDate)} – {dateLabel(endDate)} 2026
      </span>
    </div>
  );
}
