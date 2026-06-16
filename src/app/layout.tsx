import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hausärzte Karlstrasse | Darmstadt – Internisten & Nephrologie",
  description:
    "Gemeinschaftspraxis von André Kanivé und Dr. Vladko Horcicka, Ph.D. – Hausärzte, Internisten, Nephrologie in Darmstadt. Karlstrasse 45.",
  keywords:
    "Hausarzt, Darmstadt, Internist, Nephrologie, Karlstrasse, Dr. Horcicka, André Kanivé",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-white text-gray-800 antialiased">{children}</body>
    </html>
  );
}
