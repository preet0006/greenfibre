import TermsAndConditionsClient from "./TermsAndConditionsClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/terms-and-conditions`;

export const metadata = {
  title: "Website Terms, Conditions & Usage Rules",
  description:
    "Read Green Fibre's terms and conditions covering Indian Rupee pricing, order acceptance, payment security, replacements, and website usage across India.",
  alternates: alternatesFor("/terms-and-conditions"),
  openGraph: {
    title: `Website Terms, Conditions & Usage Rules | ${SITE_NAME}`,
    description:
      "Read Green Fibre's terms and conditions covering Indian Rupee pricing, orders, payments, replacements, and website usage.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Website Terms, Conditions & Usage Rules | ${SITE_NAME}`,
    description:
      "Read Green Fibre's terms and conditions covering pricing, order acceptance, payments, and replacements.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Terms & Conditions",
      item: PAGE_URL,
    },
  ],
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsAndConditionsClient />
    </>
  );
}
