import SustainabilityPage from "@/components/home/Sustainability";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/sustainability`;

export const metadata = {
  title: "Rice Husk Sustainability & Eco Impact",
  description:
    "Explore how Green Fibre upcycles agricultural rice husk into reusable tableware, drinkware & planters in India—reducing crop stubble burning and virgin plastic.",
  alternates: alternatesFor("/sustainability"),
  openGraph: {
    title: "Rice Husk Sustainability & Eco Impact | Green Fibre",
    description:
      "Explore how Green Fibre upcycles agricultural rice husk into reusable tableware, drinkware & planters in India.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/home-about.jpg`,
        width: 1200,
        height: 630,
        alt: "Green Fibre Rice Husk Sustainability and Eco Impact India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rice Husk Sustainability & Eco Impact | Green Fibre",
    description:
      "Explore how Green Fibre upcycles agricultural rice husk into reusable tableware, drinkware & planters in India.",
    images: [`${SITE_URL}/home-about.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: "Rice Husk Sustainability & Eco Impact | Green Fibre",
    description:
      "Explore how Green Fibre upcycles agricultural rice husk into reusable tableware, drinkware & planters in India—reducing crop stubble burning and virgin plastic.",
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sustainability",
        item: PAGE_URL,
      },
    ],
  },
];

export default function Sustainability() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SustainabilityPage />
    </>
  );
}
