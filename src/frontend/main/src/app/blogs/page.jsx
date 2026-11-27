import BlogsClient from "./BlogsClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/blogs`;

export const metadata = {
  title: "Sustainable Living & Rice Husk Stories",
  description:
    "Read Green Fibre stories on sustainable living, rice husk bio-composite innovation, plastic-free kitchenware, and eco-friendly home care across India.",
  alternates: alternatesFor("/blogs"),
  openGraph: {
    title: `Sustainable Living & Rice Husk Stories | ${SITE_NAME}`,
    description:
      "Read Green Fibre stories on sustainable living, rice husk bio-composite innovation, and plastic-free kitchenware in India.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/home-about.jpg`,
        width: 1200,
        height: 630,
        alt: "Green Fibre Sustainable Living Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Sustainable Living & Rice Husk Stories | ${SITE_NAME}`,
    description:
      "Read Green Fibre stories on sustainable living, rice husk bio-composite innovation, and eco-friendly home care.",
    images: [`${SITE_URL}/home-about.jpg`],
  },
  robots: { index: true, follow: true },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${PAGE_URL}#blog`,
    url: PAGE_URL,
    name: `Green Fibre Sustainability Blog`,
    description:
      "Insights on sustainable living, rice husk bio-composite innovation, and plastic-free kitchenware across India.",
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blogs", item: PAGE_URL },
    ],
  },
];

export default function BlogsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogsClient />
    </>
  );
}
