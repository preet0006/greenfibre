import GiftingLandingPage from "@/components/gifts/GiftingLandingPage";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";
import {
  fetchAllCatalogProducts,
  getEffectiveProductPrice,
  pickProductsBySlugs,
} from "@/lib/giftsData";

const PAGE_PATH = "/gifts/gifts-under-1000";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const RAW_TITLE = "Eco-Friendly Gifts Under ₹1,000 in India";
const META_DESC =
  "Browse Green Fibre sustainable return gifts, chai mug sets, soup bowls & mini gift boxes under ₹600 and ₹1,000 crafted from rice husk. Free pan-India shipping.";

export const metadata = {
  title: RAW_TITLE,
  description: META_DESC,
  keywords: [
    "gifts under 1000 India",
    "eco friendly gifts under 600",
    "wedding return gifts under 1000",
    "birthday return gifts India",
    "sustainable gifts for mom",
    "chai cup gift set",
    "rice husk mugs under 1000",
    "Green Fibre gifts under 1000",
  ],
  alternates: alternatesFor(PAGE_PATH),
  openGraph: {
    title: `${RAW_TITLE} | ${SITE_NAME}`,
    description: META_DESC,
    url: PAGE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${RAW_TITLE} | ${SITE_NAME}`,
    description: META_DESC,
  },
  robots: { index: true, follow: true },
};

const UNDER_1000_PRIORITY = [
  "mini-gift-packaging",
  "classic-mug-set-of-2",
  "statement-mug-set-of-2",
  "soup-bowl-set-of-4-with-spoon",
  "classic-mug-set-of-4",
  "viora-water-bottle-400ml",
  "statement-mug-set-of-4",
  "flora-soup-bowl-set-of-4",
  "pet-bowl",
];

const PRODUCT_NOTES = {
  "mini-gift-packaging":
    "Ready-to-gift ₹799 box with 2 microwave-reheating Statement Mugs and 4 coasters with stand — an effortless choice under ₹1,000.",
  "classic-mug-set-of-2":
    "Our most accessible rice husk gift under ₹600 (₹559): two 300ml lightweight, impact-resistant, food-contact safe chai mugs.",
  "statement-mug-set-of-2":
    "350ml rice husk & bamboo mugs (₹639) that are microwave-reheating and dishwasher suitable for coffee and masala chai lovers.",
  "soup-bowl-set-of-4-with-spoon":
    "Unbreakable 250ml bamboo & rice husk bowl set of 4 with matching spoons (₹719), microwave-reheating suitable for soups and snacks.",
  "classic-mug-set-of-4":
    "Four 300ml food-contact safe rice husk chai cups (₹799) suited for welcoming guests, student flats, and family tea tables.",
  "viora-water-bottle-400ml":
    "Compact 400ml water bottle (₹879) combining a food-contact safe stainless steel inner chamber with a rice husk outer body.",
  "statement-mug-set-of-4":
    "Family pack of four 350ml microwave-reheating and dishwasher suitable mugs (₹959) with speckled crop-waste texture.",
  "flora-soup-bowl-set-of-4":
    "Set of four 350ml Flora bowls (₹959) crafted from rice husk biocomposite — microwave-reheating and dishwasher suitable.",
  "pet-bowl":
    "600ml anti-tip rice husk pet feeding bowl (₹639) — lightweight and impact-resistant for thoughtful pet-parent gifting.",
};

const SECTIONS = [
  {
    heading: "Smart Picks Under ₹600 and Under ₹1,000 Without Plastic Clutter",
    paragraphs: [
      "Finding genuinely useful gifts under ₹600 or under ₹1,000 in India is surprisingly difficult when budget shelves are dominated by fragile ceramics or low-grade novelty plastics. Green Fibre brings nine everyday rice husk and crop-waste biocomposite products under ₹1,000 — starting at ₹559 for our Classic Mug Set of 2 — every one of them built for repeated daily kitchen or dining use.",
      "What sets these under-₹1,000 picks apart is tactile craft. Our rice husk and bamboo formulations deliver a lightweight, impact-resistant feel suited to bustling family breakfasts, college hostels, office tea corners, and travel backpacks. Even better, you never lose value to hidden shipping fees because every order on greenfibre.org ships free across India, regardless of cart total.",
    ],
    bullets: [
      "Under ₹600 hero: Classic 300ml Rice Husk Mug Set of 2 at ₹559.",
      "Under ₹800 festive hit: Mini Gift Packaging (2 Statement Mugs + 4 Coasters with Stand) at ₹799.",
      "Kid- and host-friendly tableware: 250ml Unbreakable Soup Bowl Set of 4 with Spoons at ₹719.",
    ],
  },
  {
    heading: "Ideal Budget Gifts for Return Favors, Rakhi & Birthdays",
    paragraphs: [
      "For intimate family celebrations like Haldi, Mehendi, baby naming ceremonies, and wedding return gifts, hosts increasingly prefer thoughtful items guests keep on their dining table rather than throwaway trinkets. Our Classic Mug Set of 2 (₹559), Statement Mug Set of 2 (₹639), and Unbreakable Soup Bowl Set of 4 with Spoons (₹719) give relatives practical tableware made from agricultural rice husk.",
      "Looking for gifts for mom, grandparents, colleagues, or Secret Santa exchanges under ₹1,000? If your recipient reheats beverages or evening soups in a microwave, pick the Statement Mug Set of 2/4, Mini Gift Packaging, Flora Soup Bowls, or the 250ml Soup Bowl Set of 4 with Spoons — all explicitly suited to microwave reheating. For school bags or gym commutes, the Viora 400ml bottle pairs a food-contact safe stainless steel inner chamber with a rice husk grip at ₹879.",
    ],
  },
  {
    heading: "Comparing Classic vs. Statement Mugs Before You Gift",
    paragraphs: [
      "Shoppers comparing Green Fibre chai cup sets under ₹1,000 often ask how to pick between Classic Mugs and Statement Mugs. Classic Mugs hold 300ml, start at ₹559 (Set of 2) and ₹799 (Set of 4), are lightweight, impact-resistant, food-contact safe, and are best hand-washed gently without microwave use.",
      "Statement Mugs hold 350ml, are priced at ₹639 (Set of 2) and ₹959 (Set of 4), and are formulated from rice husk and bamboo biocomposite to be both microwave-reheating suitable and dishwasher suitable. If you want an extra layer of gifting presentation right out of the carton, choose our ₹799 Mini Gift Packaging, which combines two 350ml Statement Mugs with four matching coasters and a stand.",
    ],
  },
  {
    heading: "Ordering Larger Return-Gift Quantities or Branded Gifts",
    paragraphs: [
      "Need 10+ sets for an upcoming family celebration right here? Personal retail orders of 10 or more items are processed within 3–5 business days (compared to 1–2 business days for standard orders) and still enjoy free pan-India standard shipping with 3–10 business day courier delivery.",
      "For corporate events, festive employee distributions, or GST-invoiced wholesale hampers, explore bulk pricing and custom laser engraving available on trade.greenfibre.org via our B2B wholesale platform.",
    ],
  },
];

const FAQS = [
  {
    q: "What is the lowest-priced Green Fibre gift set?",
    a: "The lowest-priced SKU in our catalog is the Classic Mug Set of 2 (300ml) at ₹559, followed by the Statement Mug Set of 2 (₹639) and Anti-Tip Pet Bowl (₹639). Every product includes free shipping across India.",
  },
  {
    q: "Which under-₹1,000 products come ready as a gift box?",
    a: "Mini Gift Packaging (₹799) comes curated specifically as a compact gift bundle containing 2 Statement Mugs (350ml) plus 4 coasters with a stand.",
  },
  {
    q: "Which under-₹1,000 tableware items are unbreakable?",
    a: "The 250ml Soup Bowl Set of 4 with Spoons (₹719) is verified unbreakable in our live product specifications, making it especially handy for homes with children and outdoor picnics.",
  },
  {
    q: "Is there any extra shipping charge on gifts under ₹600 or ₹1,000?",
    a: "No. Green Fibre provides ₹0 free standard shipping across India on all orders, including single items priced under ₹600.",
  },
];

export default async function GiftsUnder1000Page() {
  const allProducts = await fetchAllCatalogProducts();
  const priorityMap = new Map(UNDER_1000_PRIORITY.map((slug, idx) => [slug, idx]));
  const under1000 = allProducts
    .filter((p) => {
      const price = getEffectiveProductPrice(p);
      return price > 0 && price <= 1000;
    })
    .sort((a, b) => {
      const ia = priorityMap.has(a.slug) ? priorityMap.get(a.slug) : 99;
      const ib = priorityMap.has(b.slug) ? priorityMap.get(b.slug) : 99;
      if (ia !== ib) return ia - ib;
      return getEffectiveProductPrice(a) - getEffectiveProductPrice(b);
    });

  const products =
    under1000.length > 0
      ? under1000
      : pickProductsBySlugs(allProducts, UNDER_1000_PRIORITY);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: `${RAW_TITLE} | ${SITE_NAME}`,
        description: META_DESC,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Gifts", item: `${SITE_URL}/gifts` },
          { "@type": "ListItem", position: 3, name: "Gifts Under ₹1,000", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GiftingLandingPage
        badge="Curated Picks ₹559 – ₹959"
        h1="Eco-Friendly Rice Husk Gifts Under ₹1,000 & ₹600"
        intro="Shop practical Indian return gifts, chai cup sets, soup bowl bundles, steel-inner Viora 400ml bottles, and Mini Gift Boxes — every pick priced under ₹1,000 and delivered free across India."
        products={products}
        productNotes={PRODUCT_NOTES}
        sections={SECTIONS}
        faqs={FAQS}
        siblingLinks={[
          { href: "/gifts", label: "All Retail Gift Ideas" },
          { href: "/gifts/housewarming", label: "Housewarming & Griha Pravesh Gifts" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gift Ideas", href: "/gifts" },
          { label: "Gifts Under ₹1,000" },
        ]}
      />
    </>
  );
}

