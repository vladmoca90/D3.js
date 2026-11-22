import type { Metadata } from "next";
import Link from "next/link";
import SouthAfricaPopulationPieChart from "./PopulationPieChart";
import { source, totalPopulation } from "./data/population";
import styles from "./south-africa.module.css";

export const metadata: Metadata = {
  title: "South Africa | Population groups",
  description:
    "South Africa's population-group shares from Statistics South Africa's 2026 mid-year estimates.",
};

export default function SouthAfricaPopulationPage() {
  return (
    <div className={`${styles.page} min-h-screen`}>
      <main className="mx-auto! max-w-[1200px]! px-8! py-10! max-[700px]:px-[18px]! max-[700px]:py-7!">
        <Link className={`${styles.back} mb-7 inline-block underline`} href="/">
          ← Sales dashboard
        </Link>

        <h1 className="mt-0! mb-3.5!">South Africa, in perspective.</h1>

        <p className={styles.intro}>
          Population groups · {source.year} mid-year estimates
        </p>

        <div className={`${styles.summary} my-9 grid grid-cols-3 gap-6 max-[700px]:gap-3 [&>div]:pl-6 max-[700px]:[&>div]:pl-3 [&>div:first-child]:pl-0 [&_strong]:block [&_span]:mt-2 [&_span]:block`}>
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

        <SouthAfricaPopulationPieChart />

        <section className={`${styles.context} max-w-[900px] pt-7 pb-3.5`}>
          <h2 className="mt-0! mb-2.5!">About these categories</h2>

          <p>
            Stats SA reports broad population groups: Black African, Coloured,
            Indian/Asian and White. These are the source’s official labels, not a
            breakdown of individual ethnic or language communities. The figures
            are population estimates, not a new census count.
          </p>
        </section>

        <footer className={`${styles.footer} flex flex-wrap justify-between gap-3 pt-5 [&_a]:underline`}>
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
