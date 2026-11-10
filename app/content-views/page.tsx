import type { Metadata } from "next";
import ContentViews from "./ContentViews";

export const metadata: Metadata = {
  title: "Aperture — Content views",
  description: "Compare article and video views over time with interactive daily analytics.",
};

export default function Page() { return <ContentViews />; }
