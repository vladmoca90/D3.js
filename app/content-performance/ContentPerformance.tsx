"use client";
import Link from "next/link";
import { useState } from "react";
import { views, number, dateLabel } from "./content-performance-data";
import s from "./content-performance.module.css";

export default function ContentPerformance() {
  const [days, setDays] = useState(30);
  const [visible, setVisible] = useState({ articles: true, videos: true });
  const [active, setActive] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const data = views.slice(-days);
  const articles = data.reduce((a, d) => a + d.articles, 0);
  const videos = data.reduce((a, d) => a + d.videos, 0);
  const max =
    Math.ceil(
      Math.max(...data.map((d) => Math.max(d.articles, d.videos))) / 2000,
    ) * 2000;
  const x = (i: number) => 54 + (i / (data.length - 1)) * 1010;
  const y = (v: number) => 310 - (v / max) * 270;
  const path = (key: "articles" | "videos") =>
    data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d[key])}`).join(" ");
  const selected = active === null ? null : data[active];
  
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
                onClick={() => {
                  setDays(n);
                  setActive(null);
                  setNotice("");
                }}
              >
                Last {n} days
              </button>
            ))}
          </div>
          <span>
            {dateLabel(data[0].date)} – {dateLabel(data.at(-1)!.date)} 2026
          </span>
        </div>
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
        <section className={`${s.chartCard} border rounded-[12px]`}>
          <div
            className={`${s.chartHeading} max-[761px]:p-[23px_20px]! max-[761px]:items-start! max-[761px]:flex-col! max-[761px]:gap-[15px]!`}
          >
            <div>
              <h2>Views over time</h2>
              <p>A daily look at your content performance.</p>
            </div>
            <div
              className={`${s.legend} max-[761px]:gap-[16px]! [&_button]:border-0`}
            >
              {(["articles", "videos"] as const).map((key) => (
                <button
                  key={key}
                  aria-pressed={visible[key]}
                  onClick={() => setVisible((v) => ({ ...v, [key]: !v[key] }))}
                >
                  <i className={key === "articles" ? s.purple : s.teal} />
                  {key === "articles" ? "Articles" : "Videos"}
                </button>
              ))}
            </div>
          </div>
          <div
            className={`${s.chart} min-[1500px]:[&_svg]:max-h-[390px]! max-[761px]:p-[0_8px_12px]! max-[761px]:[&_svg]:min-h-[220px]! max-[761px]:[--chart-font-size:17px]`}
          >
            <div className={s.axisTitle}>Views</div>
            <svg
              viewBox="0 0 1100 355"
              role="img"
              aria-label={`Daily article and video views for the last ${days} days. Use the daily details below to explore exact values.`}
            >
              <defs>
                <linearGradient id="articleFill" x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor="#8272e7" stopOpacity=".15" />
                  <stop offset="1" stopColor="#8272e7" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <line
                    x1="54"
                    x2="1064"
                    y1={y((max * i) / 4)}
                    y2={y((max * i) / 4)}
                    stroke="#eeedf3"
                    strokeDasharray="4 5"
                  />
                  <text x="38" y={y((max * i) / 4) + 4} textAnchor="end">
                    {(max * i) / 4 / 1000}k
                  </text>
                </g>
              ))}
              {visible.articles && (
                <>
                  <path
                    d={`${path("articles")} L1064,310 L54,310 Z`}
                    fill="url(#articleFill)"
                  />
                  <path
                    d={path("articles")}
                    fill="none"
                    stroke="#8272e7"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </>
              )}
              {visible.videos && (
                <path
                  d={path("videos")}
                  fill="none"
                  stroke="#43b5ab"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              )}
              {[0, 1, 2, 3, 4, 5].map((n) => {
                const i = Math.round((n / 5) * (data.length - 1));
                return (
                  <text key={n} x={x(i)} y="343" textAnchor="middle">
                    {dateLabel(data[i].date)}
                  </text>
                );
              })}
              {active !== null && (
                <g>
                  <line
                    x1={x(active)}
                    x2={x(active)}
                    y1="35"
                    y2="310"
                    stroke="#b1a9c6"
                    strokeDasharray="4 4"
                  />
                  {(["articles", "videos"] as const).map(
                    (key) =>
                      visible[key] && (
                        <circle
                          key={key}
                          cx={x(active)}
                          cy={y(data[active][key])}
                          r="5"
                          fill={key === "articles" ? "#8272e7" : "#43b5ab"}
                          stroke="white"
                          strokeWidth="2"
                        />
                      ),
                  )}
                </g>
              )}
              <rect
                x="54"
                y="30"
                width="1010"
                height="280"
                fill="transparent"
                onPointerMove={(e) => {
                  const bounds = e.currentTarget.getBoundingClientRect();
                  setActive(
                    Math.max(
                      0,
                      Math.min(
                        data.length - 1,
                        Math.round(
                          ((e.clientX - bounds.left) / bounds.width) *
                            (data.length - 1),
                        ),
                      ),
                    ),
                  );
                }}
                onPointerLeave={() => setActive(null)}
              />
            </svg>
            {!visible.articles && !visible.videos && (
              <div className={s.empty}>
                Select Articles or Videos to show a series.
              </div>
            )}
          </div>
          <div
            className={`${s.detail} max-[761px]:p-[15px_20px]! max-[761px]:[--detail-line-height:1.6] max-[761px]:[&>span:last-child]:whitespace-nowrap! border-t`}
          >
            <span>
              {selected ? (
                <>
                  <b>{dateLabel(selected.date)}</b> &nbsp; Articles:{" "}
                  {number(selected.articles)} &nbsp; · &nbsp; Videos:{" "}
                  {number(selected.videos)}
                </>
              ) : (
                "Hover over the chart to explore daily views."
              )}
            </span>
            <span>Daily · UTC</span>
          </div>
        </section>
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
