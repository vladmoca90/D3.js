"use client";
import styles from "./population.module.css";
import { useState } from "react";
import { population, decades, millions, exact } from "./data/population";

export default function PopulationChart() {
  const [mode, setMode] = useState<"growth" | "total">("growth");
  const [selected, setSelected] = useState<number | null>(null);

  const growth = mode === "growth";
  const data = growth ? decades : population.map((d) => ({ label: String(d.year), people: d.people }));
  const max = growth ? 40000000 : 400000000;

  return (
    <section className={`${styles["chart-card"]} rounded-2xl px-8 py-7 max-[600px]:px-4 max-[600px]:py-[22px]`} aria-labelledby="chart-title">
      <div className={`${styles["chart-header"]} mb-8 flex items-center justify-between gap-6 max-[900px]:flex-col max-[900px]:items-start [&_p]:m-0`}>
        <div>
          <h2 className="mt-0! mb-2!" id="chart-title">
            {growth ? "People added each decade" : "Population at each census"}
          </h2>
          <p>
            {growth
              ? "Increase in U.S. population, by decade"
              : "Total U.S. resident population, by census year"}
          </p>
        </div>
        <div className={`${styles["toggle"]} flex shrink-0 gap-1.5 [&_button]:rounded-lg [&_button]:px-[17px] [&_button]:py-[13px] max-[600px]:[&_button]:px-3 max-[600px]:[&_button]:py-[11px]`} aria-label="Chart measure">
          {(
            [
              ["growth", "Decade growth"],
              ["total", "Total population"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              aria-pressed={mode === value}
              onClick={() => {
                setMode(value);
                setSelected(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        className={`${styles["chart-scroll"]} overflow-x-auto px-1 pt-2.5 pb-10`}
        tabIndex={0}
        role="region"
        aria-label="Population bar chart. Scroll horizontally on small screens."
      >
        <div className="flex h-[310px] min-w-[640px] gap-3">
          <div className={`${styles["axis"]} flex w-[46px] shrink-0 flex-col justify-between text-right [&_span]:-translate-y-1/2 [&_span:last-child]:translate-y-1/2`} aria-hidden="true">
            {[4, 3, 2, 1, 0].map((tick) => (
              <span key={tick}>{(tick * max) / 4 / 1000000}M</span>
            ))}
          </div>
          <div
            className={`${styles["bars"]} grid flex-1 gap-7`}
            style={{
              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
            }}
          >
            {data.map((d, i) => (
              <div className="relative flex h-full items-end justify-center" key={d.label}>
                <button
                  className={`${styles["bar"]} relative w-full max-w-[100px] rounded-t-[3px] p-0`}
                  style={{ height: `${(d.people / max) * 100}%` }}
                  aria-pressed={selected === i}
                  aria-label={`${d.label}: ${exact(d.people)} ${growth ? "people added" : "residents"}`}
                  onClick={() => setSelected(selected === i ? null : i)}
                >
                  <span className={`${styles["value"]} absolute bottom-full left-1/2 -translate-x-1/2 pb-2.5 whitespace-nowrap`}>{millions(d.people)}</span>
                </button>
                <span className={`${styles["year"]} absolute top-full mt-3 whitespace-nowrap`}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={`${styles["detail"]} my-3.5 min-h-5`} aria-live="polite">
        {selected === null
          ? "Select a bar for the exact count. M = million people."
          : `${data[selected].label}: ${exact(data[selected].people)} ${growth ? `people added (+${decades[selected].percent.toFixed(1)}%).` : "residents."}`}
      </p>
      <details className="pt-4">
        <summary className="w-fit cursor-pointer">View the underlying data</summary>
        <div className="overflow-x-auto">
          <table className="mt-5 w-full border-collapse text-right! [&_td]:px-2! [&_td]:py-3! [&_td]:whitespace-nowrap [&_th]:px-2! [&_th]:py-3! [&_th]:whitespace-nowrap [&_th:first-child]:text-left!">
            <caption className="mb-3.5 text-left">
              U.S. census counts and change since the preceding census shown
            </caption>
            <thead>
              <tr>
                <th scope="col">Census year</th>
                <th scope="col">Population</th>
                <th scope="col">Decade increase</th>
                <th scope="col">Growth</th>
              </tr>
            </thead>
            <tbody>
              {population.map((d, i) => (
                <tr key={d.year}>
                  <th scope="row">{d.year}</th>
                  <td>{exact(d.people)}</td>
                  <td>{i ? `+${exact(decades[i - 1].people)}` : "Baseline"}</td>
                  <td>{i ? `${decades[i - 1].percent.toFixed(1)}%` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
