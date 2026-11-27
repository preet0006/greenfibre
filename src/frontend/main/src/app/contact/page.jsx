import ContactClient from "./ContactClient";
import { BRAND_CONTACT, SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/contact`;

export const metadata = {
  title: "Contact Greater Noida Office & Support",
  description:
    "Contact Green Fibre (Charvik Moulds & Products Pvt Ltd) in Greater Noida, UP for eco kitchenware, planters, bulk enquiries & customer support across India.",
  alternates: alternatesFor("/contact"),
  openGraph: {
    title: `Contact Greater Noida Office & Support | ${SITE_NAME}`,
    description:
      "Contact Green Fibre in Greater Noida, UP for eco-friendly kitchenware, planters, bulk enquiries & customer support across India.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/greenfiber-logo.png`,
        width: 1200,
        height: 630,
        alt: "Contact Green Fibre India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Greater Noida Office & Support | ${SITE_NAME}`,
    description:
      "Contact Green Fibre in Greater Noida, UP for eco-friendly kitchenware, planters & support across India.",
    images: [`${SITE_URL}/greenfiber-logo.png`],
  },
  robots: { index: true, follow: true },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: `Contact Green Fibre | ${SITE_NAME}`,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
      email: BRAND_CONTACT.email,
      telephone: BRAND_CONTACT.telephone,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: PAGE_URL },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}
