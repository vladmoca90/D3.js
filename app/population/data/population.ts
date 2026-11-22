import type { PopulationEntry, DecadeGrowth } from "./population-types";

export const sourceUrl: string =
  "https://www.census.gov/data/tables/time-series/dec/popchange-data-text.html";

export const population: PopulationEntry[] = [
  { year: 1950, people: 151325798 },
  { year: 1960, people: 179323175 },
  { year: 1970, people: 203211926 },
  { year: 1980, people: 226545805 },
  { year: 1990, people: 248709873 },
  { year: 2000, people: 281421906 },
  { year: 2010, people: 308745538 },
  { year: 2020, people: 331449281 },
];

export const decades: DecadeGrowth[] = population.slice(1).map((entry, i) => ({
  label: `${population[i].year}–${entry.year}`,
  people: entry.people - population[i].people,
  percent: (entry.people / population[i].people - 1) * 100,
}));

export const millions = (value: number): string =>
  `${(value / 1000000).toFixed(1)}M`;
export const exact = (value: number): string => value.toLocaleString("en-US");
