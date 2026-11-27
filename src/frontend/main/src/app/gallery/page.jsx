import GalleryClient from "./GalleryClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/gallery`;

export const metadata = {
  title: "Eco Kitchenware & Planter Photo Gallery",
  description:
    "Explore the Green Fibre gallery showcasing rice husk tableware, planters, drinkware & plastic-free sustainable home essentials crafted for homes in India.",
  alternates: alternatesFor("/gallery"),
  openGraph: {
    title: `Eco Kitchenware & Planter Photo Gallery | ${SITE_NAME}`,
    description:
      "Explore the Green Fibre gallery showcasing rice husk tableware, planters, drinkware, and sustainable home essentials crafted in India.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/about-1.jpg`,
        width: 1200,
        height: 630,
        alt: "Green Fibre Sustainable Product Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Eco Kitchenware & Planter Photo Gallery | ${SITE_NAME}`,
    description:
      "Explore the Green Fibre gallery showcasing rice husk tableware, planters, drinkware, and home essentials.",
    images: [`${SITE_URL}/about-1.jpg`],
  },
  robots: { index: true, follow: true },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: `Sustainable Gallery | ${SITE_NAME}`,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Gallery", item: PAGE_URL },
    ],
  },
];

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryClient />
    </>
  );
}
