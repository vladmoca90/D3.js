import { sets } from "../lib/sales-data";

type Props = {
  period: number;
  date: string;
  onPeriodChange: (period: number) => void;
};

export default function SalesFilters({ period, date, onPeriodChange }: Props) {
  return (
    <div className="filters">
      <div className="period">
        <span>▦</span>
        <select
          aria-label="Sales period"
          value={period}
          onChange={(e) => onPeriodChange(Number(e.target.value))}
        >
          {sets.map((s, i) => (
            <option key={s.label} value={i}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <span>{date}</span>
      <small>All amounts in USD</small>
    </div>
  );
}
