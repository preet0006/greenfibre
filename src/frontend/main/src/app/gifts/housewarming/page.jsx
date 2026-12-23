import GiftingLandingPage from "@/components/gifts/GiftingLandingPage";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";
import { fetchAllCatalogProducts, pickProductsBySlugs } from "@/lib/giftsData";

const PAGE_PATH = "/gifts/housewarming";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const RAW_TITLE = "Eco Housewarming & Griha Pravesh Gifts";
const META_DESC =
  "Find thoughtful Griha Pravesh & housewarming gifts from Green Fibre: Tulsi planters, roti casseroles, canisters & dining sets in rice husk. Free India shipping.";

export const metadata = {
  title: RAW_TITLE,
  description: META_DESC,
  keywords: [
    "housewarming gifts India",
    "griha pravesh gift ideas",
    "eco friendly housewarming gifts",
    "new home kitchen gift",
    "tulsi gamla gift",
    "roti casserole gift",
    "new couple gifts India",
    "plant gifts for new home",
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

const HOUSEWARMING_SLUGS = [
  "tulsi-planter",
  "casserole-with-lid-2200-ml",
  "canister",
  "greenfibre-family-pack",
  "dining-gift-set",
  "mini-gift-packaging",
  "romano-planter",
  "storage-bowl-2-liter",
  "tissue-box-pair-of-2",
];

const PRODUCT_NOTES = {
  "tulsi-planter":
    "16-inch rice husk Tulsi gamla — UV-stabilized, crack-resistant, and weather-proof with drainage & aeration for verandas and courtyards.",
  "casserole-with-lid-2200-ml":
    "2200ml BioDur casserole and roti box with lid — microwave-reheating and dishwasher suitable for everyday family meals.",
  canister:
    "700ml unbreakable airtight canister set of 2 in rice husk & bamboo — neatly stores dry fruits, tea leaves, sugar, or masala staples.",
  "greenfibre-family-pack":
    "Coordinated family kitchen bundle crafted from rice husk biocomposites for welcoming a new couple or growing household.",
  "dining-gift-set":
    "Refined dining gift collection in warm speckled rice husk texture designed for new homes, anniversaries, and wedding gifts.",
  "mini-gift-packaging":
    "Compact housewarming visit gift under ₹1,000 featuring 2 Statement Mugs (microwave-reheating & dishwasher suitable) and 4 coasters with stand.",
  "romano-planter":
    "Verda 6-inch fluted planter — durable, impact-resistant, and weather-proof accent pot for balcony shelves and living rooms.",
  "storage-bowl-2-liter":
    "Generous 2-Liter BioDur kitchen bowl blended from rice husk, bamboo, and coffee husk for mixing, food prep, serving, and pantry storage.",
  "tissue-box-pair-of-2":
    "Two matching BioDur tissue boxes (18.5 × 12 × 8 cm) that are weather-proof, UV-stabilized, and impact-resistant for dining tables and study rooms.",
};

const SECTIONS = [
  {
    heading: "Auspicious & Everyday Griha Pravesh Gifts They Will Use Daily",
    paragraphs: [
      "When invited to a Griha Pravesh puja or a friend's first apartment move-in, selecting something both spiritually resonant and genuinely practical makes your gesture memorable. In countless Indian households, welcoming a new home begins with setting up an auspicious Tulsi gamla in the courtyard or balcony and stocking the kitchen shelf with clean, durable serveware.",
      "Green Fibre's housewarming collection brings together traditional warmth and resilient modern engineering. Crafted from upcycled agricultural rice husk and crop-waste BioDur biocomposites, every planter, casserole, canister, and gift set delivers a warm earth-toned speckled finish without heavy ceramic fragility or single-use plastic waste.",
    ],
    bullets: [
      "Tulsi Planter (16-inch, ₹2,274): UV-stabilized, crack-resistant, weather-proof construction with drainage and aeration.",
      "Casserole with Lid (2200ml, ₹2,319): Generous BioDur roti box that is microwave-reheating and dishwasher suitable.",
      "Canister Set of 2 (700ml, ₹1,039): Verified unbreakable and airtight kitchen dabba set for tea, coffee, snacks, and dry fruits.",
    ],
  },
  {
    heading: "Pairing Planters & Tableware for Couples Moving Into a New Home",
    paragraphs: [
      "A favourite housewarming combination among young couples and families is pairing an indoor plant gift with dining-table utility. For apartments with compact sunlit balconies or console tables, the 6-inch Verda (Romano) fluted planter (₹1,759) offers a durable, impact-resistant, weather-proof home for money plants, snake plants, or peace lilies — while the 4-inch Bamboo Table Top Planter (₹1,119) suits study desks and bookshelves.",
      "Inside the kitchen, pairing our 2200ml Casserole with Lid and 700ml Unbreakable Airtight Canister Set of 2 covers daily chapati serving alongside crisp tea-leaf and dry fruit storage. Looking for a single curated box? Choose the Dining Gift Set (₹5,600) or Green Fibre Family Pack (₹6,400) for milestone family housewarmings, or pick the ₹799 Mini Gift Packaging when visiting neighbours.",
    ],
  },
  {
    heading: "Care Instructions & Material Transparency for New Homeowners",
    paragraphs: [
      "New homeowners love knowing exactly how to care for kitchenware before unpacking. Our BioDur casserole (2200ml), Statement Mugs (350ml), Mini Gift Packaging mugs, and Flora Soup Bowls are explicitly microwave-reheating suitable and dishwasher suitable, making weeknight reheating effortless.",
      "By contrast, our 2-Liter BioDur Storage Bowl is built for open mixing, salad prep, serving, and pantry organization (hand-wash only; no lid or microwave use), and our Classic Mugs and Canister Set of 2 should likewise be washed gently with mild dish soap. Honest care means every Green Fibre piece stays handsome for years of hosting.",
    ],
  },
  {
    heading: "Fast Free Pan-India Delivery Straight to Their New Address",
    paragraphs: [
      "Attending a housewarming remotely or shipping ahead of the Griha Pravesh ceremony? Enter your host's pin code directly at checkout on greenfibre.org. All retail orders ship free anywhere in India with zero minimum order threshold.",
      "Standard orders dispatch within 1–2 business days (3–5 business days for bulk orders of 10+ items) and arrive across Indian metros and towns within 3–10 business days, backed by our 7-day replacement guarantee for transit damage. Planning custom housewarming hampers for an entire residential project or corporate relocation? Visit trade.greenfibre.org for bulk options.",
    ],
  },
];

const FAQS = [
  {
    q: "What makes the 16-inch Tulsi Planter ideal for outdoor Indian balconies?",
    a: "Our 16-inch Tulsi Planter is crafted from rice husk biocomposite that is UV-stabilized, crack-resistant, and weather-proof, and includes built-in drainage and root aeration suitable for sunny balconies and verandas.",
  },
  {
    q: "Does the 2-Liter Storage Bowl come with a lid?",
    a: "No. The 2-Liter BioDur Storage Bowl is an open multi-purpose kitchen bowl engineered for food prep, mixing, serving, and dry storage. For sealed dry pantry storage, choose our 700ml Unbreakable Canister Set of 2 with airtight lids.",
  },
  {
    q: "Can the 2200ml Casserole with Lid go into the microwave or dishwasher?",
    a: "Yes. The 2200ml BioDur Casserole with Lid is both microwave-reheating suitable and dishwasher suitable for everyday family meals like rotis, dal, and biryani.",
  },
  {
    q: "How long does delivery take for a housewarming gift across India?",
    a: "We offer free standard shipping across India on every order. Processing takes 1–2 business days (3–5 days for 10+ items), and courier delivery takes 3–10 business days depending on location.",
  },
];

export default async function HousewarmingGiftsPage() {
  const allProducts = await fetchAllCatalogProducts();
  const products = pickProductsBySlugs(allProducts, HOUSEWARMING_SLUGS);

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
          { "@type": "ListItem", position: 3, name: "Housewarming Gifts", item: PAGE_URL },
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
        badge="Griha Pravesh & New Home Collection"
        h1="Eco-Friendly Housewarming & Griha Pravesh Gifts in India"
        intro="Welcome friends and family into a new home with purposeful rice husk and BioDur gifts — featuring our 16-inch UV-stabilized Tulsi gamla, 2200ml casserole roti box, unbreakable airtight canisters, and curated dining packs shipped free across India."
        products={products}
        productNotes={PRODUCT_NOTES}
        sections={SECTIONS}
        faqs={FAQS}
        siblingLinks={[
          { href: "/gifts", label: "All Retail Gift Ideas" },
          { href: "/gifts/gifts-under-1000", label: "Gifts Under ₹1,000" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gift Ideas", href: "/gifts" },
          { label: "Housewarming Gifts" },
        ]}
      />
    </>
  );
}

