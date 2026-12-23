import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import {
  ALTERNATE_NAMES,
  BRAND_CONTACT,
  BRAND_SOCIALS,
  LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata = {
  title: {
    default: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
    template: "%s | Green Fibre",
  },
  metadataBase: new URL(SITE_URL),
  description:
    "Shop eco-friendly kitchenware, rice husk planters, drinkware & sustainable home essentials crafted in India by Green Fibre. Durable, food-safe design.",
  keywords: [
    "Green Fibre",
    "Greenfibre",
    "Greenfibre kitchenware",
    "Green Fibre India",
    "kitchenware",
    "kitchenware online India",
    "eco friendly kitchenware",
    "sustainable kitchen products India",
    "kitchen storage containers",
    "kitchen canisters",
    "airtight canister set",
    "serving bowls",
    "soup bowls",
    "soup bowl with spoon",
    "casserole with lid",
    "storage bowls",
    "tableware",
    "rice husk tableware",
    "dining set",
    "dinner plates",
    "quarter plates",
    "serving tray",
    "serving spoons",
    "cutlery",
    "coasters with stand",
    "drinkware",
    "coffee mugs",
    "reusable mugs",
    "water bottles",
    "stainless steel inner water bottle",
    "reusable water bottle",
    "roti casserole",
    "chapati box",
    "masala box",
    "dry fruit container",
    "chai cups",
    "eco friendly planters",
    "tulsi planter",
    "tulsi gamla",
    "pet bowl",
    "tissue box holder",
    "eco friendly homeware",
    "corporate gifts with GST invoice",
    "microwave-reheating suitable mugs",
    "dishwasher suitable",
    "food-safe design",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
    description:
      "Eco-friendly rice husk kitchenware, planters, drinkware and home essentials crafted in India by Green Fibre.",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/greenfiber-logo.png",
        width: 1200,
        height: 630,
        alt: "Green Fibre Eco-Friendly Kitchenware and Planters India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Fibre | Eco-Friendly Kitchenware & Planters India",
    description:
      "Eco-friendly rice husk kitchenware, planters, drinkware and home essentials crafted in India by Green Fibre.",
    images: ["/greenfiber-logo.png"],
  },
  ...(gscVerification || bingVerification
    ? {
        verification: {
          ...(gscVerification ? { google: gscVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
  },
};

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "OnlineStore"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: [
        ...ALTERNATE_NAMES,
        "Greenfibre India",
        "Green Fibre India",
        "Greenfibre Kitchenware",
      ],
      legalName: LEGAL_NAME,
      url: SITE_URL,
      mainEntityOfPage: SITE_URL,
      brand: {
        "@type": "Brand",
        "@id": `${SITE_URL}/#brand`,
        name: SITE_NAME,
        alternateName: ALTERNATE_NAMES,
        url: SITE_URL,
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/greenfiber-logo.png`,
      },
      description:
        "Eco-friendly products engineered by blending agricultural rice husk with durable polymers. High-strength, food-contact safe, and sustainable essentials for conscious living.",
      disambiguatingDescription:
        "Indian manufacturer of eco-friendly rice husk bio-composite kitchenware, planters, drinkware, and homeware powered by Charvik Moulds and Products Private Limited.",
      email: BRAND_CONTACT.email,
      telephone: BRAND_CONTACT.telephone,
      address: {
        "@type": "PostalAddress",
        streetAddress: BRAND_CONTACT.streetAddress,
        addressLocality: BRAND_CONTACT.addressLocality,
        addressRegion: BRAND_CONTACT.addressRegion,
        postalCode: BRAND_CONTACT.postalCode,
        addressCountry: BRAND_CONTACT.addressCountry,
      },
      areaServed: "IN",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: BRAND_CONTACT.telephone,
        email: BRAND_CONTACT.email,
        url: `${SITE_URL}/contact`,
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: BRAND_SOCIALS,
      knowsAbout: [
        "Eco-friendly kitchenware",
        "Rice husk tableware and serving bowls",
        "Stainless steel inner and reusable water bottles",
        "Coffee mugs and drinkware",
        "Casseroles and kitchen storage canisters",
        "Eco-friendly planters and homeware",
      ],
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        "@id": `${SITE_URL}/#return-policy`,
        applicableCountry: "IN",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        url: `${SITE_URL}/replacement-policy`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Green Fibre Kitchenware, Drinkware & Homeware Catalog",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Kitchen & Dining",
            url: `${SITE_URL}/shop?category=kitchen-and-dining`,
          },
          {
            "@type": "OfferCatalog",
            name: "Tableware",
            url: `${SITE_URL}/shop?category=tableware`,
          },
          {
            "@type": "OfferCatalog",
            name: "Drinkware & Mugs",
            url: `${SITE_URL}/shop?category=drinkware`,
          },
          {
            "@type": "OfferCatalog",
            name: "Water Bottles",
            url: `${SITE_URL}/shop?category=bottle`,
          },
          {
            "@type": "OfferCatalog",
            name: "Kitchen Storage & Canisters",
            url: `${SITE_URL}/shop?category=storage`,
          },
          {
            "@type": "OfferCatalog",
            name: "Planters",
            url: `${SITE_URL}/shop?category=planter`,
          },
          {
            "@type": "OfferCatalog",
            name: "Gift Boxes & Hampers",
            url: `${SITE_URL}/shop?category=gift-boxes`,
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: [...ALTERNATE_NAMES, "Green Fibre India"],
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M4W47L2N"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());",
          }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-white text-gray-900"
        style={{ fontFamily: "var(--font-inter, 'Inter', sans-serif)" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {/* Subtle organic texture overlay for natural depth */}
        <div
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        <Navbar />

        {/* Main content area */}
        <main className="flex-1 pt-[104px] md:pt-[136px]">
          {children}
        </main>

        <Footer />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: "#ffffff",
              color: "#1f2937",
              border: "1px solid rgba(21, 128, 61, 0.15)",
              borderRadius: "16px",
              fontSize: "14px",
              fontFamily: "var(--font-inter, 'Inter', sans-serif)",
              fontWeight: "500",
              padding: "14px 18px",
              boxShadow:
                "0 10px 40px rgba(21, 128, 61, 0.08), 0 4px 12px rgba(21, 128, 61, 0.04)",
            },
            success: {
              iconTheme: { primary: "#16a34a", secondary: "#ffffff" },
              style: {
                borderLeft: "4px solid #16a34a",
                background:
                  "linear-gradient(to right, #f0fdf4 0%, #ffffff 100%)",
              },
            },
            error: {
              iconTheme: { primary: "#dc2626", secondary: "#ffffff" },
              style: {
                borderLeft: "4px solid #dc2626",
                background:
                  "linear-gradient(to right, #fef2f2 0%, #ffffff 100%)",
              },
            },
            loading: {
              iconTheme: { primary: "#15803d", secondary: "#dcfce7" },
              style: {
                borderLeft: "4px solid #15803d",
              },
            },
          }}
        />
        <FloatingButtons />
      </body>
    </html>
  );
}
