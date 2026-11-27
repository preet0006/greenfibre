import About from "@/components/home/AboutUsClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/about`;

export const metadata = {
  title: "About Rice Husk Eco Kitchenware & Story",
  description:
    "Learn how Green Fibre in Greater Noida, India crafts durable planters, homeware & kitchenware with food-safe design from upcycled rice husk bio-composites.",
  alternates: alternatesFor("/about"),
  openGraph: {
    title: "About Rice Husk Eco Kitchenware & Story | Green Fibre",
    description:
      "Learn how Green Fibre in Greater Noida, India crafts durable kitchenware, planters & homeware with food-safe design from upcycled rice husk.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/about-1.jpg`,
        width: 1200,
        height: 630,
        alt: "About Green Fibre Rice Husk Sustainable Living",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Rice Husk Eco Kitchenware & Story | Green Fibre",
    description:
      "Learn how Green Fibre in Greater Noida, India crafts durable kitchenware, planters & homeware with food-safe design from upcycled rice husk.",
    images: [`${SITE_URL}/about-1.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: "About Rice Husk Eco Kitchenware & Story | Green Fibre",
    description:
      "Learn how Green Fibre in Greater Noida, India crafts durable planters, homeware & kitchenware with food-safe design from upcycled rice husk bio-composites.",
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
        name: "About Us",
        item: PAGE_URL,
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <About />
    </>
  );
}
