import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matias Francomano — Fullstack Developer & Infra Engineer",
  description:
    "Fullstack Developer and Linux Systems & Security Administrator. Specialized in management systems for regulated sectors: government, health and justice.",
  keywords: [
    "Fullstack Developer",
    "Node.js",
    "Spring Boot",
    "React",
    "Angular",
    "Linux",
    "SysAdmin",
    "Cybersecurity",
    "CCNA",
    "Argentina",
    "Freelance",
    "LATAM",
  ],
  authors: [{ name: "Matias Francomano" }],
  openGraph: {
    title: "Matias Francomano — Fullstack Developer & Infra Engineer",
    description:
      "Critical management systems for regulated sectors — government, health & justice.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matias Francomano — Fullstack Developer & Infra Engineer",
    description:
      "Critical management systems for regulated sectors — government, health & justice.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
