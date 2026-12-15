import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Public_Sans, Source_Serif_4 } from "next/font/google";
import { FloatingActions, Footer, Header } from "@/components/layout";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Body: a plain, highly legible public-sector sans.
const publicSans = Public_Sans({ variable: "--font-public-sans", subsets: ["latin"] });

// Headings: a classical serif that echoes the serif POORNIMA wordmark.
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], weight: ["600", "700"] });

// Only for the Sanskrit motto on the homepage.
const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["600"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Autonomous Engineering College in Jaipur`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    images: ["/images/campus/gate.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${publicSans.variable} ${sourceSerif.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
