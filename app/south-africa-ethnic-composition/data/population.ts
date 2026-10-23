import type { PopulationGroup, PopulationSource } from "./population-types";

export const source: PopulationSource = {
  title: "Mid-year population estimates, 2026",
  publisher: "Statistics South Africa",
  year: 2026,
  published: "30 July 2026",
  url: "https://www.statssa.gov.za/publications/P0302/P03022026.pdf",
  table: "Table 1, page viii",
};

export const totalPopulation: number = 63522380;

// Published population-group categories and rounded percentages, Table 1.
// Use counts for slice geometry; the published shares sum to 99.9% due to rounding.
export const populationGroups: readonly PopulationGroup[] = [
  {
    id: "black-african",
    label: "Black African",
    people: 51916167,
    percentage: 81.7,
    color: "#087f80",
  },

  {
    id: "coloured",
    label: "Coloured",
    people: 5361892,
    percentage: 8.4,
    color: "#d9a34b",
  },

  {
    id: "indian-asian",
    label: "Indian/Asian",
    people: 1723056,
    percentage: 2.7,
    color: "#aa83bb",
  },

  {
    id: "white",
    label: "White",
    people: 4521265,
    percentage: 7.1,
    color: "#5377a0",
  },
];
