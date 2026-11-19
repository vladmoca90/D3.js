import { number } from "../content-performance-data";
import s from "../content-performance.module.css";

type PerformanceMetricsProps = {
  articles: number;
  videos: number;
  days: number;
};

export default function PerformanceMetrics({
  articles,
  videos,
  days,
}: PerformanceMetricsProps) {
  return (
    <section
      className={`${s.metrics} max-[761px]:grid-cols-2! max-[761px]:gap-[25px_0]! max-[761px]:p-[22px_0]! max-[761px]:[&>div]:p-[0_20px]! max-[761px]:[&>div:nth-child(2)]:border-0! max-[761px]:[--metrics-font-size:27px] border rounded-[12px] [&>div]:border-r [&>div:last-child]:border-0`}
      aria-label="Views summary"
    >
      <div>
        <span>Total views</span>
        <strong>{number(articles + videos)}</strong>
        <small>Across articles and videos</small>
      </div>
      <div>
        <span>
          <i className={`${s.purple} rounded-full`} />
          Article views
        </span>
        <strong>{number(articles)}</strong>
        <small>
          {((articles / (articles + videos)) * 100).toFixed(1)}% of all
          views
        </small>
      </div>
      <div>
        <span>
          <i className={`${s.teal} rounded-full`} />
          Video views
        </span>
        <strong>{number(videos)}</strong>
        <small>
          {((videos / (articles + videos)) * 100).toFixed(1)}% of all views
        </small>
      </div>
      <div>
        <span>Daily average</span>
        <strong>{number(Math.round((articles + videos) / days))}</strong>
        <small>Views per day over this period</small>
      </div>
    </section>
  );
}
