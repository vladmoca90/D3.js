export type ContentView = {
  date: string;
  articles: number;
  videos: number;
};

export const views: ContentView[] = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 7, 3 + i)).toISOString().slice(0, 10),
  articles: Math.round(
    2100 + i * 32 + Math.sin(i * 0.78) * 650 + Math.cos(i * 0.29) * 350,
  ),
  videos: Math.round(
    1300 + i * 24 + Math.sin(i * 0.78 + 1) * 490 + Math.cos(i * 0.38) * 280,
  ),
}));

export const number = (n: number) => n.toLocaleString("en-GB");

export const dateLabel = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });