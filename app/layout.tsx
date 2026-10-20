import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Aperture — Sales overview",
  description:
    "Interactive sales statistics and category performance dashboard.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
