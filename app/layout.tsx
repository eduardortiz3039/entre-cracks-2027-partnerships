import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import { event } from "@/data/site";

const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${event.name} 2027 · ${event.theme}`,
  description: `${event.edition} de ${event.name}, organizada por ${event.organizer}. ${event.tagline} ${event.dateLabel} · ${event.city} (${event.dateStatus.toLowerCase()}).`,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: `${event.name} · ${event.theme}`,
    description: event.tagline,
    type: "website",
    locale: "es_MX",
  },
};
export const viewport: Viewport = { themeColor: "#05070d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
