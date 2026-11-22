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
    <div
      className={`${styles["population"]} min-h-screen [&_a]:underline [&_button]:cursor-pointer`}
    >
      <main className="mx-auto! max-w-[1320px]! px-10! pt-[50px]! pb-6! max-[600px]:px-[18px]! max-[600px]:py-[30px]!">
        <Link href="/">← Sales dashboard</Link>
        <header className="block! h-auto! p-0! [&_p]:m-0">
          <h1 className="mt-0! mb-3.5!">A growing nation.</h1>
          <p>U.S. population, decade by decade · 1950–2020</p>
        </header>
        <section
          className={`${styles["stats"]} my-[42px] grid grid-cols-3 max-[600px]:my-7 max-[600px]:grid-cols-1 max-[600px]:gap-[18px] [&>div]:px-8 max-[900px]:[&>div]:px-[18px] max-[600px]:[&>div]:p-0 [&>div:first-child]:pl-0 max-[600px]:[&>div]:flex max-[600px]:[&>div]:items-baseline max-[600px]:[&>div]:gap-4 [&_strong]:block max-[600px]:[&_strong]:min-w-[150px] [&_span]:mt-1 [&_span]:block`}
          aria-label="Population overview"
        >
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
        <footer className="flex justify-between gap-5 max-[600px]:flex-col max-[600px]:gap-0">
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