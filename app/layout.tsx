import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ReportCartProvider } from "@/components/ReportCart";
import { SITE_URL, SITE_NAME, BOARD_TAGLINE, ROBOTS } from "@/lib/site";

// Vendored OFL fonts (see app/fonts/LICENSE.txt): builds need no network access.
const display = localFont({
  src: "./fonts/SourceSerif4-latin-opsz.woff2",
  variable: "--font-display",
  weight: "200 900",
  display: "swap",
  fallback: ["Georgia", "Cambria", "serif"],
});
const body = localFont({
  src: "./fonts/LibreFranklin-latin-wght.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lodestone Global | Private Company Board Advisory",
    template: "%s | Lodestone",
  },
  description: `${BOARD_TAGLINE} Lodestone Global helps private and family-owned companies build and develop high-performing boards.`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Lodestone Global | Private Company Board Advisory",
    description:
      "Board formation, independent director recruitment, board effectiveness and private-company board compensation research.",
  },
  twitter: { card: "summary_large_image" },
  robots: ROBOTS,
};

export const viewport: Viewport = { themeColor: "#07192B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <a href="#main" className="skip-link bg-white px-4 py-3 font-medium text-ink shadow">
          Skip to content
        </a>
        <ReportCartProvider>{children}</ReportCartProvider>
      </body>
    </html>
  );
}
