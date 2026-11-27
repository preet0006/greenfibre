import ReplacementPolicyClient from "./ReplacementPolicyClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/replacement-policy`;

export const metadata = {
  title: "7-Day Replacement Policy & Buyer Terms",
  description:
    "Read Green Fibre's 7-day replacement policy covering damaged, defective, or incorrect items, inspection steps, replacement shipping, and consumer rights.",
  alternates: alternatesFor("/replacement-policy"),
  openGraph: {
    title: `7-Day Replacement Policy & Buyer Terms | ${SITE_NAME}`,
    description:
      "Read Green Fibre's 7-day replacement policy covering damaged, defective, or incorrect items and statutory consumer rights.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `7-Day Replacement Policy & Buyer Terms | ${SITE_NAME}`,
    description:
      "Read Green Fibre's 7-day replacement policy covering damaged, defective, or incorrect items.",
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
      name: "Replacement Policy",
      item: PAGE_URL,
    },
  ],
};

export default function ReplacementPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReplacementPolicyClient />
    </>
  );
}
