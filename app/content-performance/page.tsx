import type { Metadata } from "next";
import ContentPerformance from "./ContentPerformance";

export const metadata: Metadata = {
  title: "Aperture — Content performance",
  description: "Compare article and video views over time with interactive daily analytics.",
};

export default function Page() { return <ContentPerformance />; }
