import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { siteConfig } from "@/config/site";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { CallBar } from "@/components/site/call-bar";
import { ContactBar } from "@/components/site/contact-bar";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

/** Trimmed to the weights and letters in use, a third of the Google files. */
const archivo = localFont({
  src: "../fonts/archivo.woff2",
  weight: "600 700",
  variable: "--font-archivo",
});
const dmSans = localFont({
  src: "../fonts/dm-sans.woff2",
  weight: "400 700",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Charter bus, mini bus, and sprinter van rentals for groups of every size, serving all 50 states. Request a free quote or call to plan your trip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable}`}>
      <body className="flex min-h-svh flex-col pb-24 antialiased md:pb-0">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <ContactBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
