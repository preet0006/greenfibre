import ShopPageClient from "@/components/home/ShopPageClient";
import { SITE_NAME, SITE_URL, alternatesFor, clampText, getApiBase } from "@/lib/seo";

const API_URL = getApiBase();

const ALLOWED_PARAMS = [
  "category",
  "subCategory",
  "minPrice",
  "maxPrice",
  "isFeatured",
  "inStock",
  "sort",
  "page",
];

async function getProducts(sp) {
  try {
    const params = new URLSearchParams();
    ALLOWED_PARAMS.forEach((key) => {
      const val = sp?.[key];
      if (val) params.set(key, val);
    });

    const res = await fetch(`${API_URL}/product?${params.toString()}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return { products: [], pagination: null };

    const data = await res.json();
    return { products: data.products || [], pagination: data.pagination || null };
  } catch (err) {
    console.error("SSR shop fetch error:", err);
    return { products: [], pagination: null };
  }
}

async function getCategory(categorySlugOrId) {
  if (!categorySlugOrId) return null;
  try {
    const res = await fetch(
      `${API_URL}/categories/${encodeURIComponent(categorySlugOrId)}`,
      { next: { revalidate: 300 } },
    );
    if (res.ok) {
      const data = await res.json();
      if (data?.category) return data.category;
    }

    // Fallback: match slug or ObjectId against category list
    const listRes = await fetch(`${API_URL}/categories?includeEmpty=true`, {
      next: { revalidate: 300 },
    });
    if (!listRes.ok) return null;
    const listData = await listRes.json();
    return (
      (listData?.categories || []).find(
        (c) =>
          c.slug === categorySlugOrId ||
          String(c._id) === String(categorySlugOrId),
      ) || null
    );
  } catch {
    return null;
  }
}

function buildCategoryTitle(categoryName) {
  const candidates = [
    `Eco-Friendly ${categoryName} Online India`,
    `Shop Eco ${categoryName} Online India`,
    `Eco ${categoryName} Collection India`,
    `Eco ${categoryName} Online India`,
    `Shop Eco ${categoryName}`,
    categoryName,
  ];
  // Layout appends " | Green Fibre" (14 chars); target 36-46 raw (50-60 rendered)
  const inSweetSpot = candidates.find((c) => c.length >= 36 && c.length <= 46);
  if (inSweetSpot) return inSweetSpot;
  return candidates.find((c) => c.length <= 46) || clampText(categoryName, 46);
}

function normalizeSentence(text) {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function trimSentenceOrWord(raw, maxLen = 160) {
  const clean = (raw || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let fitted = "";
  for (const s of sentences) {
    const next = fitted ? `${fitted} ${s}` : s;
    if (next.length <= maxLen) fitted = next;
    else break;
  }
  if (fitted.length >= 60) return fitted;
  return clampText(clean, maxLen);
}

function descriptionTags(text) {
  const lower = text.toLowerCase();
  const tags = new Set();
  if (lower.includes("green fibre")) tags.add("brand");
  if (lower.includes("rice husk") || lower.includes("crop-waste")) tags.add("material");
  if (lower.includes("food-safe")) tags.add("safe");
  if (lower.includes("india") || lower.includes("nationwide")) tags.add("india");
  if (lower.includes("deliver") || lower.includes("shipped")) tags.add("delivery");
  if (lower.includes("reus") || lower.includes("everyday")) tags.add("reuse");
  return tags;
}

function buildCategoryDescription(category) {
  const raw =
    category.metaDescription ||
    category.description ||
    `Explore eco-friendly ${category.name} crafted from upcycled rice husk bio-composites.`;
  const lead = normalizeSentence(trimSentenceOrWord(raw, 160));
  if (lead.length >= 150 && lead.length <= 160) return lead;

  const closingParts = [
    {
      text: "Crafted with upcycled rice husk bio-composites by Green Fibre for everyday homes.",
      tags: ["material", "brand", "reuse"],
    },
    {
      text: "Shop durable Green Fibre essentials with reliable delivery across India.",
      tags: ["brand", "delivery", "india"],
    },
    {
      text: "Crafted by Green Fibre for everyday reuse across Indian homes.",
      tags: ["brand", "reuse", "india"],
    },
    {
      text: "Shop durable Green Fibre essentials crafted with food-safe design in India.",
      tags: ["brand", "safe", "india"],
    },
    {
      text: "Shop durable Green Fibre essentials across India.",
      tags: ["brand", "india"],
    },
    {
      text: "Shop Green Fibre essentials crafted with food-safe design.",
      tags: ["brand", "safe"],
    },
    {
      text: "Built with food-safe design for everyday Indian homes.",
      tags: ["safe", "reuse", "india"],
    },
    {
      text: "Shop at Green Fibre with delivery across India.",
      tags: ["brand", "delivery", "india"],
    },
    {
      text: "Pan-India home delivery available.",
      tags: ["delivery", "india"],
    },
    {
      text: "Food-safe design for daily use.",
      tags: ["safe", "reuse"],
    },
    {
      text: "Durable design for daily reuse.",
      tags: ["reuse"],
    },
  ];

  const baseTags = descriptionTags(lead);
  const fitsWithoutRepeat = (usedTags, part) =>
    !part.tags.some((t) => usedTags.has(t));

  if (lead.length < 150) {
    for (const p1 of closingParts) {
      if (!fitsWithoutRepeat(baseTags, p1)) continue;
      const single = `${lead} ${p1.text}`;
      if (single.length >= 150 && single.length <= 160) return single;
    }
    for (const p1 of closingParts) {
      if (!fitsWithoutRepeat(baseTags, p1)) continue;
      const mid = `${lead} ${p1.text}`;
      if (mid.length >= 150) continue;
      const midTags = new Set([...baseTags, ...p1.tags]);
      for (const p2 of closingParts) {
        if (!fitsWithoutRepeat(midTags, p2)) continue;
        const pair = `${mid} ${p2.text}`;
        if (pair.length >= 150 && pair.length <= 160) return pair;
      }
    }
    let assembled = lead;
    let usedTags = baseTags;
    for (const part of closingParts) {
      if (!fitsWithoutRepeat(usedTags, part)) continue;
      if (assembled.length + 1 + part.text.length <= 160) {
        assembled = `${assembled} ${part.text}`;
        usedTags = new Set([...usedTags, ...part.tags]);
        if (assembled.length >= 150) return assembled;
      }
    }
    if (assembled.length > lead.length) return assembled;
  }

  return trimSentenceOrWord(
    `Shop eco-friendly ${category.name} crafted with rice husk bio-composites by Green Fibre. Durable food-safe design with delivery across India.`,
    160,
  );
}

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const category = await getCategory(sp?.category);

  const hasFacetOrPage = Boolean(
    sp?.subCategory ||
      sp?.minPrice ||
      sp?.maxPrice ||
      sp?.isFeatured ||
      sp?.inStock ||
      sp?.sort ||
      (sp?.page && String(sp.page) !== "1"),
  );

  const rawTitle = category
    ? category.metaTitle
      ? clampText(category.metaTitle.replace(/\s*\|\s*Green\s*Fibre$/i, ""), 46)
      : buildCategoryTitle(category.name)
    : "Shop Eco Kitchenware, Planters & Homeware";

  const description = category
    ? buildCategoryDescription(category)
    : "Browse Green Fibre's eco-friendly rice husk kitchenware, durable planters, bottles, mugs & gift hampers in India. Food-safe design for everyday essentials.";

  const cleanPath = category?.slug
    ? `/shop?category=${encodeURIComponent(category.slug)}`
    : "/shop";
  const canonicalUrl = `${SITE_URL}${cleanPath}`;

  return {
    title: rawTitle,
    description,
    alternates: alternatesFor(canonicalUrl),
    robots: hasFacetOrPage
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/banner-shop-mobile-v3.png`,
          width: 1200,
          height: 552,
          alt: `${SITE_NAME} Sustainable Collection`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      images: [`${SITE_URL}/banner-shop-mobile-v3.png`],
    },
  };
}

export default async function ShopPage({ searchParams }) {
  const sp = await searchParams;
  const [{ products, pagination }, category] = await Promise.all([
    getProducts(sp),
    getCategory(sp?.category),
  ]);

  const cleanPath = category?.slug
    ? `/shop?category=${encodeURIComponent(category.slug)}`
    : "/shop";
  const pageUrl = `${SITE_URL}${cleanPath}`;

  const shopJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: category
          ? `Eco-Friendly ${category.name} | ${SITE_NAME}`
          : `Shop Eco Kitchenware, Planters & Homeware | ${SITE_NAME}`,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        ...(products.length > 0
          ? { mainEntity: { "@id": `${pageUrl}#itemlist` } }
          : {}),
      },
      ...(products.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${pageUrl}#itemlist`,
              itemListElement: products.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                url: `${SITE_URL}/shop/${p.slug}`,
                name: p.name,
                image:
                  p.mainImage ||
                  p.colors?.[0]?.images?.[0]?.original ||
                  p.colors?.[0]?.images?.[0]?.card,
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Shop",
            item: `${SITE_URL}/shop`,
          },
          ...(category?.slug
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: category.name,
                  item: pageUrl,
                },
              ]
            : []),
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shopJsonLd) }}
      />
      <ShopPageClient initialProducts={products} initialPagination={pagination} />
    </>
  );
}
