import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";
import SiteFrame from "@/components/site-frame";
import { Providers } from "@/components/providers";

/* Body font — Space Grotesk; heading font — Unbounded (from the template). */
const spaceGroteskSans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  alternates: { canonical: "./" },
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author, url: config.site }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    siteName: config.author,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: config.title, description: config.description.short },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0c0a0e", colorScheme: "dark" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  url: config.site,
  image: `${config.site}/tanu.png`,
  jobTitle: "Full-Stack & AI Developer",
  description: config.description.long,
  email: `mailto:${config.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Mirai School of Technology (AKTU)" },
  sameAs: [config.social.github, config.social.linkedin, config.social.leetcode],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[spaceGroteskSans.variable, unbounded.variable, "font-sans", "dark"].join(" ")} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      {/* extensions (e.g. Grammarly) add attributes to <body>; ignore those harmless mismatches */}
      <body suppressHydrationWarning>
        <Providers>
          <SiteFrame>{children}</SiteFrame>
        </Providers>
      </body>
    </html>
  );
}
