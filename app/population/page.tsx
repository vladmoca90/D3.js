import type { Metadata } from "next";
import Link from "next/link";
import styles from "./population.module.css";
export const metadata: Metadata = {
  title: "A growing nation | U.S. population",
  description: "U.S. Census population growth from 1950 to 2020.",
};
import PopulationChart from "./PopulationChart";
import { population, millions, sourceUrl } from "./data/population";

export default function Home() {
  const first = population[0].people;
  const last = population[population.length - 1].people;

  return (
    <div className={styles.population}>
      <main>
        <Link href="/">← Sales dashboard</Link>
        <header>
          <h1>A growing nation.</h1>
          <p>U.S. population, decade by decade · 1950–2020</p>
        </header>
        <section className={styles["stats"]} aria-label="Population overview">
          <div>
            <strong>{millions(first)}</strong>
            <span>U.S. population in 1950</span>
          </div>
          <div>
            <strong>{millions(last)}</strong>
            <span>U.S. population in 2020</span>
          </div>
          <div>
            <strong>+{((last / first - 1) * 100).toFixed(1)}%</strong>
            <span>Total increase, 1950–2020</span>
          </div>
        </section>
        <PopulationChart />
        <footer>
          <p>
            Source:{" "}
            <a href={sourceUrl} target="_blank" rel="noreferrer">
              U.S. Census Bureau
            </a>{" "}
            · Decennial resident population counts.
          </p>
          <p>50 states + D.C. · Excludes Puerto Rico</p>
        </footer>
      </main>
    </div>
  );
}
