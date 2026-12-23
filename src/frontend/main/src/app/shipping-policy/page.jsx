import ShippingPolicyClient from "./ShippingPolicyClient";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";

const PAGE_URL = `${SITE_URL}/shipping-policy`;

export const metadata = {
  title: "Free India Shipping Policy & Delivery Guide",
  description:
    "Review Green Fibre's free shipping policy on all orders across India, 1–2 business day processing times, 3–10 day courier delivery windows, and order tracking.",
  alternates: alternatesFor("/shipping-policy"),
  openGraph: {
    title: `Free India Shipping Policy & Delivery Guide | ${SITE_NAME}`,
    description:
      "Review Green Fibre's free shipping policy on all orders across India, processing times, estimated delivery windows, and order tracking.",
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `Free India Shipping Policy & Delivery Guide | ${SITE_NAME}`,
    description:
      "Review Green Fibre's free shipping policy on all orders across India, processing times, and courier order tracking.",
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
      name: "Shipping Policy",
      item: PAGE_URL,
    },
  ],
};

export default function ShippingPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ShippingPolicyClient />
    </>
  );
}
