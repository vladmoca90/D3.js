"use client";

import { useState } from "react";

import { populationGroups, totalPopulation } from "./data/population";
import styles from "./south-africa.module.css";

const slices = populationGroups.map((group, index) => {
  const before = populationGroups
    .slice(0, index)
    .reduce((sum, item) => sum + item.people, 0);

  const start = (before / totalPopulation) * Math.PI * 2 - Math.PI / 2;

  const angle = (group.people / totalPopulation) * Math.PI * 2;

  const end = start + angle;

  return {
    ...group,
    path: `M 180 180 L ${180 + 160 * Math.cos(start)} ${180 + 160 * Math.sin(start)} A 160 160 0 ${angle > Math.PI ? 1 : 0} 1 ${180 + 160 * Math.cos(end)} ${180 + 160 * Math.sin(end)} Z`,
  };
});

export default function PopulationPieChart() {
  const [selected, setSelected] = useState<string | null>(null);

  const active = populationGroups.find((group) => group.id === selected);

  const select = (id: string) =>
    setSelected((current) => (current === id ? null : id));

  return (
    <section className={styles.card} aria-labelledby="composition-title">
      <h2 id="composition-title">Population composition</h2>

      <p className={styles.subtitle}>
        Share of South Africa’s estimated resident population
      </p>

      <div className={styles.chartLayout}>
        <svg
          className={styles.pie}
          viewBox="0 0 360 360"
          role="group"
          aria-label="South Africa population groups, 2026"
        >
          {slices.map((group) => (
            <path
              key={group.id}
              d={group.path}
              fill={group.color}
              stroke="white"
              strokeWidth="2"
              tabIndex={0}
              role="button"
              aria-pressed={selected === group.id}
              aria-label={`${group.label}: ${group.percentage.toFixed(1)}%, ${group.people.toLocaleString("en-ZA")} people`}
              opacity={selected && selected !== group.id ? 0.45 : 1}
              onClick={() => select(group.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  select(group.id);
                }
              }}
            >
              <title>{`${group.label}: ${group.percentage.toFixed(1)}%`}</title>
            </path>
          ))}
        </svg>

        <div className={styles.legend}>
          {populationGroups.map((group) => (
            <button
              key={group.id}
              aria-pressed={selected === group.id}
              onClick={() => select(group.id)}
              className={styles.legendRow}
            >
              <span
                className={styles.swatch}
                style={{ background: group.color }}
              />

              <span className={styles.groupName}>
                {group.label}
                <small>{group.people.toLocaleString("en-ZA")} people</small>
              </span>

              <strong>{group.percentage.toFixed(1)}%</strong>
            </button>
          ))}

          <p className={styles.detail} aria-live="polite">
            {active
              ? `${active.label}: ${active.percentage.toFixed(1)}% of the population, an estimated ${active.people.toLocaleString("en-ZA")} people.`
              : "Select a slice or a category to explore its share."}
          </p>
        </div>
      </div>

      <p className={styles.note}>
        Percentages are reproduced as published and total 99.9% due to rounding.
        Slice sizes use the underlying population counts.
      </p>
    </section>
  );
}
