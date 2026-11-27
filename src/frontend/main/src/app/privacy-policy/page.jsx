import PrivacyPolicyClient from "./PrivacyPolicyClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/privacy-policy`;

export const metadata = {
  title: "Privacy Policy & Customer Data Protection",
  description:
    "Read Green Fibre's privacy policy explaining how we collect, process, store, and protect your personal order, payment, and account data on greenfibre.org.",
  alternates: alternatesFor("/privacy-policy"),
  openGraph: {
    title: `Privacy Policy & Customer Data Protection | ${SITE_NAME}`,
    description:
      "Read Green Fibre's privacy policy explaining how we collect, process, store, and protect customer data on greenfibre.org.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Privacy Policy & Customer Data Protection | ${SITE_NAME}`,
    description:
      "Read Green Fibre's privacy policy explaining how we collect, use, and protect personal information.",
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
      name: "Privacy Policy",
      item: PAGE_URL,
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrivacyPolicyClient />
    </>
  );
}
