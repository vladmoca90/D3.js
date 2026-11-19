export const names = [
  "Electronics",
  "Clothing",
  "Home & living",
  "Beauty & care",
  "Sports & outdoors",
];
export const colors = ["#7868e6", "#aaa0ef", "#cdc6f6", "#ecb18c", "#a8cbbb"];
export const sets = [
  {
    label: "This month",
    date: "October 1–31, 2026",
    sales: [48240, 32160, 24120, 16080, 13400],
    orders: [402, 536, 268, 402, 134],
    previous: 121100,
  },
  {
    label: "Last month",
    date: "September 1–30, 2026",
    sales: [42300, 29200, 22800, 14900, 11900],
    orders: [360, 490, 250, 375, 120],
    previous: 112400,
  },
  {
    label: "This quarter",
    date: "October–December 2026",
    sales: [145800, 101400, 72500, 51400, 38900],
    orders: [1215, 1690, 806, 1285, 389],
    previous: 367700,
  },
];
export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

export type SalesPeriod = (typeof sets)[number];
