"use client";
import Link from "next/link";
import { useState } from "react";
import { views } from "./content-performance-data";
import DateRangeFilter from "./components/DateRangeFilter";
import PerformanceMetrics from "./components/PerformanceMetrics";
import ViewsChart from "./components/ViewsChart";
import DailyDataTable from "./components/DailyDataTable";
import s from "./content-performance.module.css";

export default function ContentPerformance() {
  const [days, setDays] = useState(30);
  const [visible, setVisible] = useState({ articles: true, videos: true });
  const [active, setActive] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const data = views.slice(-days);
  const articles = data.reduce((a, d) => a + d.articles, 0);
  const videos = data.reduce((a, d) => a + d.videos, 0);
  
  function download() {
    const csv =
      "Date,Article views,Video views\n" +
      data.map((d) => `${d.date},${d.articles},${d.videos}`).join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `content-performance-${days}-days.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Your CSV report has been downloaded.");
  }
  
  return (
    <div className={`${s.page} [&_i]:rounded-full`}>
      <div
        className={`${s.topbar} max-[761px]:p-[0_22px]! max-[761px]:h-[70px]! border-b`}
      >
        <Link href="/" className={`${s.brand} [&_b]:rounded-[11px]`}>
          <b>a</b>aperture<span>.</span>
        </Link>
        <span className={`${s.breadcrumb} max-[761px]:hidden!`}>
          Workspace <span>/</span> Content analytics
        </span>
        <span className={`${s.sample} [&_i]:rounded-full`}>
          <i /> Sample data
        </span>
      </div>
      <main
        className={`${s.main} min-[1500px]:pt-[50px]! max-[761px]:p-[26px_20px]!`}
      >
        <Link href="/" className={s.back}>
          ← Back to overview
        </Link>
        <div
          className={`${s.heading} min-[1500px]:mt-[36px]! max-[761px]:items-start! max-[761px]:flex-col! max-[761px]:m-[24px_0]! max-[761px]:[--heading-font-size:29px] max-[761px]:[--heading-line-height:1.6]`}
        >
          <div>
            <h1>Every view tells a story.</h1>
            <p>See how your articles and videos connect with your audience.</p>
          </div>
          <button
            className={`${s.export} border rounded-[8px]`}
            onClick={download}
          >
            ↓ &nbsp; Export report
          </button>
        </div>
        <DateRangeFilter
          days={days}
          startDate={data[0].date}
          endDate={data.at(-1)!.date}
          onDaysChange={(days) => {
            setDays(days);
            setActive(null);
            setNotice("");
          }}
        />
        <PerformanceMetrics articles={articles} videos={videos} days={days} />
        <ViewsChart
          data={data}
          days={days}
          visible={visible}
          active={active}
          onToggleSeries={(key) => setVisible((v) => ({ ...v, [key]: !v[key] }))}
          onActiveChange={setActive}
        />
        <DailyDataTable data={data} days={days} />
        <div
          className={`${s.footer} max-[761px]:gap-[20px]! max-[761px]:[--footer-font-size:10px]`}
        >
          <span>A little data. A clearer picture.</span>
          <span>Illustrative sample data · 2026</span>
        </div>
        <div className={s.notice} role="status">
          {notice}
        </div>
      </main>
    </div>
  );
}
