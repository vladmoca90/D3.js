import { dateLabel, number, type ContentView } from "../content-performance-data";
import s from "../content-performance.module.css";

type DailyDataTableProps = {
  data: ContentView[];
  days: number;
};

export default function DailyDataTable({ data, days }: DailyDataTableProps) {
  return (
    <details
      className={`${s.table} max-[761px]:p-[17px_20px]! border rounded-[10px] [&_th]:border-b [&_td]:border-b`}
    >
      <summary>
        Explore daily data <span>{days} days</span>
      </summary>
      <div>
        <table>
          <caption>Daily content performance — sample data</caption>
          <thead>
            <tr>
              <th>Date</th>
              <th>Articles</th>
              <th>Videos</th>
              <th>Total views</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.date}>
                <td>{dateLabel(d.date)} 2026</td>
                <td>{number(d.articles)}</td>
                <td>{number(d.videos)}</td>
                <td>{number(d.articles + d.videos)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
