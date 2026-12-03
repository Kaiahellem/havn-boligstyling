import type { Metadata } from "next";

export const siteName = "HAVN Boligstyling";
export const siteUrl = "https://styling.havnbolig.no";

const defaultImage = {
  url: "/forsideHAVN.JPG",
  width: 2400,
  height: 1600,
  alt: "HAVN Boligstyling — interiør",
};

/** Short keyword line shown above the hero heading and used as part of the homepage H1. */
export const heroKeywordLine = "Boligstyling i Oslo og Akershus";

/**
 * schema.org LocalBusiness data for the homepage, so Google (and AI search)
 * can read who the business is, what it offers and which area it serves.
 * Contact fields come from Sanity and are left out when empty.
 */
export function buildLocalBusinessJsonLd({
  epost,
  telefon,
  instagramUrl,
}: {
  epost?: string;
  telefon?: string;
  instagramUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/havn-symbol.svg`,
    image: `${siteUrl}${defaultImage.url}`,
    description:
      "Boligstyling i Oslo og Akershus: fullstyling, delstyling og veiledning før salg og utleie av bolig.",
    ...(epost ? { email: epost } : {}),
    ...(telefon ? { telephone: telefon } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Oslo",
      addressCountry: "NO",
    },
    areaServed: [
      { "@type": "City", name: "Oslo" },
      { "@type": "AdministrativeArea", name: "Akershus" },
    ],
    knowsAbout: ["Boligstyling", "Interiørstyling", "Styling før salg", "Styling før utleie"],
    makesOffer: ["Fullstyling", "Delstyling", "Veiledning"].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, serviceType: "Boligstyling" },
      areaServed: ["Oslo", "Akershus"],
    })),
    ...(instagramUrl ? { sameAs: [instagramUrl] } : {}),
  };
}

/** Builds per-page title/description/OG/Twitter metadata so every route gets its own, non-duplicate values. */
export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: "nb_NO",
      type: "website",
      images: [defaultImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultImage.url],
    },
  };
}
