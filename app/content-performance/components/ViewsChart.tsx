import { dateLabel, number, type ContentView } from "../content-performance-data";
import s from "../content-performance.module.css";

type ViewsChartProps = {
  data: ContentView[];
  days: number;
  visible: Record<"articles" | "videos", boolean>;
  active: number | null;
  onToggleSeries: (series: "articles" | "videos") => void;
  onActiveChange: (index: number | null) => void;
};

export default function ViewsChart({
  data,
  days,
  visible,
  active,
  onToggleSeries,
  onActiveChange,
}: ViewsChartProps) {
  const max =
    Math.ceil(
      Math.max(...data.map((d) => Math.max(d.articles, d.videos))) / 2000,
    ) * 2000;
  const x = (i: number) => 54 + (i / (data.length - 1)) * 1010;
  const y = (v: number) => 310 - (v / max) * 270;
  const path = (key: "articles" | "videos") =>
    data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d[key])}`).join(" ");
  const selected = active === null ? null : data[active];

  return (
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
              onClick={() => onToggleSeries(key)}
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
              onActiveChange(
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
            onPointerLeave={() => onActiveChange(null)}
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
  );
}
