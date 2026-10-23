import type { Metadata } from "next";
import Link from "next/link";

import PopulationPieChart from "./PopulationPieChart";
import { source, totalPopulation } from "./data/population";
import styles from "./south-africa.module.css";

export const metadata: Metadata = {
  title: "South Africa | Population groups",
  description:
    "South Africa's population-group shares from Statistics South Africa's 2026 mid-year estimates.",
};

export default function SouthAfricaPage() {
  return (
    <div className={styles.page}>
      <main className={styles.content}>
        <Link className={styles.back} href="/">
          ← Sales dashboard
        </Link>

        <h1>South Africa, in perspective.</h1>

        <p className={styles.intro}>
          Population groups · {source.year} mid-year estimates
        </p>

        <div className={styles.summary}>
          <div>
            <strong>{(totalPopulation / 1000000).toFixed(2)}M</strong>
            <span>Estimated residents</span>
          </div>

          <div>
            <strong>4</strong>
            <span>Published population groups</span>
          </div>

          <div>
            <strong>2026</strong>
            <span>Latest release · {source.published}</span>
          </div>
        </div>

        <PopulationPieChart />

        <section className={styles.context}>
          <h2>About these categories</h2>

          <p>
            Stats SA reports broad population groups: Black African, Coloured,
            Indian/Asian and White. These are the source’s official labels, not a
            breakdown of individual ethnic or language communities. The figures
            are population estimates, not a new census count.
          </p>
        </section>

        <footer className={styles.footer}>
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.publisher} — {source.title}
          </a>

          <span>
            {source.table} · Latest release verified 23 October 2026
          </span>
        </footer>
      </main>
    </div>
  );
}
