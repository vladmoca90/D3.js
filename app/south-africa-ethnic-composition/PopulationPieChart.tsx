"use client";
import { useState } from "react";
import { populationGroups, totalPopulation } from "./data/population";
import styles from "./south-africa.module.css";

const ethnicSlices = populationGroups.map((group, index) => {
  const before = populationGroups.slice(0, index).reduce((sum, item) => sum + item.people, 0);
  const start = (before / totalPopulation) * Math.PI * 2 - Math.PI / 2;
  const angle = (group.people / totalPopulation) * Math.PI * 2;
  const end = start + angle;

  return {
    ...group,
    path: `M 180 180 L ${180 + 160 * Math.cos(start)} ${180 + 160 * Math.sin(start)} A 160 160 0 ${angle > Math.PI ? 1 : 0} 1 ${180 + 160 * Math.cos(end)} ${180 + 160 * Math.sin(end)} Z`,
  };
});

export default function SouthAfricaPopulationPieChart() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = populationGroups.find((group) => group.id === selected);
  const select = (id: string) =>
    setSelected((current) => (current === id ? null : id));

  return (
    <section className={`${styles.card} rounded-[18px] p-[30px] max-[700px]:px-[18px] max-[700px]:py-[22px]`} aria-labelledby="composition-title">
      <h2 className="mt-0! mb-2.5!" id="composition-title">Population composition</h2>

      <p className={`${styles.subtitle} m-0`}>
        Share of South Africa’s estimated resident population
      </p>

      <div className="my-7 grid grid-cols-2 items-center gap-11 max-[700px]:grid-cols-1 max-[700px]:gap-[18px]">
        <svg
          className={`${styles.pie} m-auto w-full max-w-[380px] overflow-visible max-[700px]:max-w-[300px] [&_path]:cursor-pointer`}
          viewBox="0 0 360 360"
          role="group"
          aria-label="South Africa population groups, 2026"
        >
          {ethnicSlices.map((group) => (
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

        <div >
          {populationGroups.map((group) => (
            <button
              key={group.id}
              aria-pressed={selected === group.id}
              onClick={() => select(group.id)}
              className={`${styles.legendRow} flex w-full items-center gap-3.5 rounded-md px-3 py-[17px] text-left`}
            >
              <span
                className="size-3 shrink-0 rounded-[3px]"
                style={{ background: group.color }}
              />

              <span className={`${styles.groupName} flex-1 [&_small]:mt-1.5 [&_small]:block`}>
                {group.label}
                <small>{group.people.toLocaleString("en-ZA")} people</small>
              </span>

              <strong>{group.percentage.toFixed(1)}%</strong>
            </button>
          ))}

          <p className={`${styles.detail} mx-3 mt-[18px] mb-0 min-h-12`} aria-live="polite">
            {active
              ? `${active.label}: ${active.percentage.toFixed(1)}% of the population, an estimated ${active.people.toLocaleString("en-ZA")} people.`
              : "Select a slice or a category to explore its share."}
          </p>
        </div>
      </div>

      <p className={`${styles.note} m-0 pt-[18px]`}>
        Percentages are reproduced as published and total 99.9% due to rounding.
        Slice sizes use the underlying population counts.
      </p>
    </section>
  );
}
