import { Geist, Geist_Mono, IBM_Plex_Mono, IBM_Plex_Sans, Orbitron } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// METADATA EXPORT - Das ist der richtige Weg für App Router
export const metadata = {
  title: "Moritz – Software Engineer | modev",
  description:
    "Moritz, Software Engineer. Webanwendungen über den gesamten Stack – Frontend, Backend und verteilte Systeme mit TypeScript, Python, Java und C#. Teil von Agile Developer.",

  // Basis Meta-Tags
  keywords: [
    "Software Engineer",
    "Microservices",
    "Kafka",
    "Python",
    "Java",
    "C#",
    "TypeScript",
    "Distributed Systems",
    "Web Applications",
  ],
  authors: [{ name: "modev" }],
  creator: "modev",
  publisher: "modev",
  robots: "index, follow",

  // Open Graph
  openGraph: {
    title: "Moritz – Software Engineer | modev",
    description:
      "Moritz, Software Engineer. Webanwendungen über den gesamten Stack – Frontend, Backend und verteilte Systeme mit TypeScript, Python, Java und C#. Teil von Agile Developer.",
    url: "https://example.com/de",
    siteName: "modev",
    locale: "de_DE",
    type: "website",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Moritz – Software Engineer | modev",
    description:
      "Moritz, Software Engineer. Webanwendungen über den gesamten Stack – Frontend, Backend und verteilte Systeme mit TypeScript, Python, Java und C#. Teil von Agile Developer.",
  },

  // Canonical und Alternates
  alternates: {
    canonical: "https://example.com/de",
    languages: {
      de: "https://example.com/de",
      en: "https://example.com/en",
      "x-default": "https://example.com/de",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://example.com/#organization",
                  name: "modev",
                  url: "https://example.com",
                  sameAs: [],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://example.com/#website",
                  url: "https://example.com",
                  name: "modev",
                  publisher: { "@id": "https://example.com/#organization" },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: "https://example.com/?s={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
                {
                  "@type": "Service",
                  name: "Software Engineering",
                  provider: { "@id": "https://example.com/#organization" },
                  areaServed: ["DE", "EN"],
                  offers: { "@type": "Offer", priceRange: "€€–€€€" },
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${orbitron.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
