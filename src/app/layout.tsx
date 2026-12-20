import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "L'Atelier Dar — Modern Moroccan-Mediterranean Fine Dining | Casablanca",
  description:
    "Where tradition meets modern gastronomy. Experience elevated Moroccan-Mediterranean cuisine, warm brass candlelight, and curated hospitality in the heart of Casablanca.",
  keywords: [
    "L'Atelier Dar",
    "Casablanca restaurant",
    "Moroccan fine dining",
    "Mediterranean fusion",
    "luxury dining Morocco",
  ],
  openGraph: {
    title: "L'Atelier Dar — Casablanca",
    description:
      "Modern Moroccan-Mediterranean Fusion & Fine Dining. Reserve your table in Gauthier, Casablanca.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
        />
      </head>
      <body className="min-h-screen bg-obsidian font-sans text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
