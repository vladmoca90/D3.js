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
    <section className={styles["chart-card"]} aria-labelledby="chart-title">
      <div className={styles["chart-header"]}>
        <div>
          <h2 id="chart-title">
            {growth ? "People added each decade" : "Population at each census"}
          </h2>
          <p>
            {growth
              ? "Increase in U.S. population, by decade"
              : "Total U.S. resident population, by census year"}
          </p>
        </div>
        <div className={styles["toggle"]} aria-label="Chart measure">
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
        className={styles["chart-scroll"]}
        tabIndex={0}
        role="region"
        aria-label="Population bar chart. Scroll horizontally on small screens."
      >
        <div className={styles["plot"]}>
          <div className={styles["axis"]} aria-hidden="true">
            {[4, 3, 2, 1, 0].map((tick) => (
              <span key={tick}>{(tick * max) / 4 / 1000000}M</span>
            ))}
          </div>
          <div
            className={styles["bars"]}
            style={{
              gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
            }}
          >
            {data.map((d, i) => (
              <div className={styles["column"]} key={d.label}>
                <button
                  className={styles["bar"]}
                  style={{ height: `${(d.people / max) * 100}%` }}
                  aria-pressed={selected === i}
                  aria-label={`${d.label}: ${exact(d.people)} ${growth ? "people added" : "residents"}`}
                  onClick={() => setSelected(selected === i ? null : i)}
                >
                  <span className={styles["value"]}>{millions(d.people)}</span>
                </button>
                <span className={styles["year"]}>{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className={styles["detail"]} aria-live="polite">
        {selected === null
          ? "Select a bar for the exact count. M = million people."
          : `${data[selected].label}: ${exact(data[selected].people)} ${growth ? `people added (+${decades[selected].percent.toFixed(1)}%).` : "residents."}`}
      </p>
      <details>
        <summary>View the underlying data</summary>
        <div className={styles["table-scroll"]}>
          <table>
            <caption>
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
