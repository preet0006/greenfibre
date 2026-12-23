import GiftingLandingPage from "@/components/gifts/GiftingLandingPage";
import { SITE_NAME, SITE_URL, alternatesFor } from "@/lib/seo";
import { fetchAllCatalogProducts, pickProductsBySlugs } from "@/lib/giftsData";

const PAGE_PATH = "/gifts";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const RAW_TITLE = "Eco-Friendly Gift Sets & Ideas Online India";
const META_DESC =
  "Shop Green Fibre eco-friendly kitchenware, mug sets, planters & housewarming gift boxes under ₹600 & ₹1000 made from rice husk biocomposites. Free shipping.";

export const metadata = {
  title: RAW_TITLE,
  description: META_DESC,
  keywords: [
    "eco friendly gifts India",
    "rice husk gift sets",
    "gifts under 1000 India",
    "gifts under 600 India",
    "housewarming gifts India",
    "wedding return gifts",
    "gifts for mom",
    "new couple gifts",
    "plant gifts India",
    "Green Fibre gifts",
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

const FEATURED_SLUGS = [
  "mini-gift-packaging",
  "dining-gift-set",
  "desk-gift-set",
  "greenfibre-family-pack",
  "casserole-with-lid-2200-ml",
  "tulsi-planter",
  "canister",
  "statement-mug-set-of-4",
  "viora-water-bottle-600ml",
];

const PRODUCT_NOTES = {
  "mini-gift-packaging":
    "Thoughtful gift box under ₹1,000 featuring 2 Statement Mugs (microwave-reheating and dishwasher suitable) plus 4 coasters with stand.",
  "dining-gift-set":
    "Signature rice husk dining gift box designed for milestone family occasions, wedding gifts, and newly set Indian kitchens.",
  "desk-gift-set":
    "Practical rice husk study and home-office gift collection built for daily hydration, tea breaks, and clutter-free desks.",
  "greenfibre-family-pack":
    "Complete everyday rice husk kitchen and dining bundle ideal for new couples, new homes, and multi-generational family kitchens.",
  "casserole-with-lid-2200-ml":
    "2200ml BioDur roti box and casserole with lid — microwave-reheating and dishwasher suitable for rotis, pulao, and curries.",
  "tulsi-planter":
    "16-inch rice husk Tulsi gamla planter, UV-stabilized, crack-resistant, and weather-proof with built-in drainage and aeration.",
  canister:
    "700ml unbreakable airtight canister set of 2 crafted from rice husk and bamboo — ideal as a masala box or dry fruit dabba.",
  "statement-mug-set-of-4":
    "350ml rice husk and bamboo chai cup set of 4 that is microwave-reheating and dishwasher suitable for lively evening tea conversations.",
  "viora-water-bottle-600ml":
    "Everyday 600ml Viora water bottle built with a food-contact safe stainless steel inner chamber and a speckled rice husk exterior.",
};

const SECTIONS = [
  {
    heading: "Thoughtful Eco-Friendly Gifts Crafted for Indian Homes",
    paragraphs: [
      "Choosing a meaningful gift in India often comes down to balancing lasting utility with refined presentation. Traditional decorative showpieces tend to sit untouched in cupboards, whereas single-use plastic kitchenware quickly stains, warps, or chips. Green Fibre bridges that gap with durable everyday tableware, chai cup sets, storage canisters, bottles, and planters moulded from agricultural rice husk and crop-waste BioDur biocomposites.",
      "Because rice husk is an agricultural by-product of paddy harvesting, turning it into long-lasting household utility pieces gives farm residue a second life inside your kitchen rather than letting it go to waste. Each piece retains a warm, organic tactile grain that pairs naturally with both brass festive accents and contemporary Indian modular kitchens. Whether you are shopping for a close friend's birthday, Mother's Day gifts for mom, anniversary surprises, or thoughtful new couple gifts, every Green Fibre SKU ships free across India with zero minimum spend.",
    ],
    bullets: [
      "Starting from ₹559 for Classic Mugs (Set of 2) — honest everyday gifts under ₹600 and under ₹1,000.",
      "Coordinated curated sets including the Mini Gift Packaging, Desk Gift Set, Dining Gift Set, and Family Pack.",
      "Free pan-India courier shipping on every single retail order, dispatched within 1–2 business days.",
    ],
  },
  {
    heading: "Gifting by Occasion: Raksha Bandhan, Weddings & New Beginnings",
    paragraphs: [
      "Indian gifting calendars run year-round: Raksha Bandhan hampers for siblings who appreciate design-led coffee mugs, shagun and wedding return gifts under ₹1,000 that guests will genuinely reuse every morning, and auspicious Tulsi gamla planters for elders and green-thumb friends. Our Mini Gift Packaging at ₹799 makes gifting effortless by pairing two 350ml Statement Mugs with four matching coasters and a stand inside a single cohesive box.",
      "For newlyweds setting up a flat in Bengaluru, Mumbai, Delhi NCR, Pune, or Hyderabad, our Casserole with Lid (2200ml roti box), Unbreakable Airtight Canister Set of 2 (700ml dry fruit dabba and tea/coffee storage), and BioDur Family Pack help stock the pantry with cohesive, shatter-resistant essentials. Need an outdoor-ready plant gift? Pair the UV-stabilized 16-inch Tulsi Planter for verandas or the Verda 6-inch fluted planter and 4-inch Bamboo Table Top Planter for sunlit windowsills.",
    ],
  },
  {
    heading: "Retail vs. Corporate Gifting: Choosing the Right Green Fibre Store",
    paragraphs: [
      "This online store (greenfibre.org) is built specifically for individual shoppers, families, and personal celebration orders across India — with instant online checkout, 7-day replacement coverage on transit damage or defects, and free standard shipping regardless of basket size. Most personal orders process in 1–2 business days and arrive across Indian pin codes within 3–10 business days.",
      "If you are sourcing festival corporate gifts, employee welcome kits, dealer appreciation hampers, or custom-engraved drinkware for an organisation, please visit our dedicated wholesale and B2B platform at trade.greenfibre.org. That portal provides GST billing workflows, tiered volume pricing, and custom laser engraving available on trade.greenfibre.org for teams of all sizes.",
    ],
  },
  {
    heading: "How to Pair Everyday Kitchenware Into Custom Family Hampers",
    paragraphs: [
      "Many Indian shoppers love creating personal gift baskets tailored to how a household eats, hosts, and decorates. A classic tea-time hamper pairs our 300ml Classic Mug Set (Set of 2 at ₹559 or Set of 4 at ₹799) or microwave-reheating suitable Statement Mugs with a 700ml Unbreakable Airtight Canister Set of 2 filled at home with Assam leaf tea, roasted makhanas, or festive dry fruits. That kitchen dabba set immediately upgrades pantry shelves while replacing brittle disposable jars.",
      "For young hosts and students moving into a new apartment, combining the 250ml Unbreakable Soup Bowl Set of 4 with Spoons (₹719) with a 2-Liter BioDur Storage Bowl for salad mixing and dry pantry prep creates an instantly useful dining starter kit. Every item arrives packed carefully from our Indian fulfilment centre with tracking sent via SMS and email.",
    ],
  },
];

const FAQS = [
  {
    q: "What budget-friendly gifts does Green Fibre offer in India?",
    a: "Our curated retail gifts start at ₹559 for the Classic 300ml Mug Set of 2. Options under ₹1,000 include the Statement Mug Set of 2 (₹639), Anti-Tip Pet Bowl (₹639), Unbreakable Soup Bowl Set of 4 with Spoons (₹719), Classic Mug Set of 4 (₹799), Mini Gift Packaging (₹799), Viora 400ml Water Bottle (₹879), Statement Mug Set of 4 (₹959), and Flora Soup Bowl Set of 4 (₹959).",
  },
  {
    q: "Is shipping free on all retail gift orders?",
    a: "Yes. Every order placed on greenfibre.org qualifies for free standard delivery anywhere in India, with no minimum order value. Orders are processed in 1–2 business days (3–5 days for orders of 10 or more items) and delivered within 3–10 business days.",
  },
  {
    q: "Are all Green Fibre gift items microwave or dishwasher suitable?",
    a: "Only specific SKUs are microwave-reheating or dishwasher suitable: Statement Mugs (Sets of 2 and 4), Mini Gift Packaging mugs, Flora Soup Bowls, and the 2200ml Casserole with Lid are microwave-reheating and dishwasher suitable. The 250ml Soup Bowl Set of 4 with Spoons is microwave-reheating suitable. Classic Mugs, Canisters, Viora Bottles, Storage Bowl 2L, and Planters should be hand-washed with mild soap.",
  },
  {
    q: "Can I order bulk Diwali corporate gifts or laser-engraved hampers here?",
    a: "For bulk orders, GST corporate gifting, or custom laser engraving available on trade.greenfibre.org, please place your inquiry through our dedicated B2B portal at trade.greenfibre.org/corporate-gifting.",
  },
];

export default async function GiftsHubPage() {
  const allProducts = await fetchAllCatalogProducts();
  const products = pickProductsBySlugs(allProducts, FEATURED_SLUGS);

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
          { "@type": "ListItem", position: 2, name: "Gifts", item: PAGE_URL },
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
        badge="Retail Gift Guide — Free Shipping India"
        h1="Eco-Friendly Rice Husk Gift Sets & Daily Kitchenware Gifts"
        intro="Discover thoughtful retail gifts crafted from agricultural rice husk and BioDur biocomposites — from under-₹600 chai mug pairs and ₹799 Mini Gift Boxes to auspicious Tulsi planters and complete family kitchen packs."
        products={products}
        productNotes={PRODUCT_NOTES}
        sections={SECTIONS}
        faqs={FAQS}
        siblingLinks={[
          { href: "/gifts/gifts-under-1000", label: "Explore Gifts Under ₹1,000" },
          { href: "/gifts/housewarming", label: "Explore Housewarming & Griha Pravesh Gifts" },
        ]}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gift Ideas" }]}
      />
    </>
  );
}

