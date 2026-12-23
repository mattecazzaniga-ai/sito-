import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { contact, eventInfo, siteConfig } from "@/content/site";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#273460",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Torneo aziendale di calcio a 5 a Oristano`,
    template: `${siteConfig.name} — %s`,
  },
  description: siteConfig.description,
  keywords: [
    "Aziende in Campo",
    "aziendeincampo",
    "torneo calcio a 5 aziende",
    "calcio a 5 Oristano",
    "torneo aziendale Oristano",
    "calcetto tra aziende",
    "eventi sportivi aziendali Oristano",
  ],
  ...(siteConfig.organizer
    ? { authors: [{ name: siteConfig.organizer }], creator: siteConfig.organizer }
    : {}),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Torneo aziendale di calcio a 5 a Oristano`,
    description: siteConfig.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Torneo aziendale di calcio a 5 a Oristano`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "ZLkFpd47GbWoJVbUCzGdj35fCZ4ifsMWMQib8eAwM-g",
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo-mark-color.png`,
    sport: eventInfo.sport,
    ...(siteConfig.organizer
      ? { parentOrganization: { "@type": "Organization", name: siteConfig.organizer } }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: eventInfo.location,
      addressLocality: "Oristano",
      addressCountry: "IT",
    },
    sameAs: [contact.instagram, contact.tiktok],
  };

  // Segnale in più per Google verso il nome del brand invece del solo dominio
  // nei risultati di ricerca (non garantisce il risultato, è algoritmico).
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  // SportsEvent richiede uno startDate valido: lo si genera solo quando la
  // data della prossima edizione è precisa (eventInfo.isPreciseDate), per non
  // pubblicare un Event con una data provvisoria o assente (markup non valido).
  const nextEventJsonLd =
    eventInfo.isPreciseDate && eventInfo.preciseIsoDate
      ? {
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: `${siteConfig.name} — ${eventInfo.dateLabel}`,
          startDate: eventInfo.preciseIsoDate,
          // Ogni edizione passata si è svolta in una sola giornata.
          endDate: eventInfo.preciseIsoDate,
          sport: eventInfo.sport,
          location: {
            "@type": "Place",
            name: "MC Sport Oristano",
            address: { "@type": "PostalAddress", streetAddress: eventInfo.location, addressLocality: "Oristano", addressCountry: "IT" },
          },
          image: [`${siteConfig.url}/opengraph-image`],
          ...(siteConfig.organizer
            ? { organizer: { "@type": "Organization", name: siteConfig.organizer } }
            : {}),
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          url: `${siteConfig.url}/#iscrizione`,
        }
      : null;

  return (
    <html lang="it" className={`${barlowCondensed.variable} ${barlow.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {nextEventJsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(nextEventJsonLd) }}
          />
        ) : null}
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
