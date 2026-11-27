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

function buildCategoryDescription(category) {
  if (category.metaDescription) {
    return clampText(category.metaDescription, 158);
  }
  const suffix = ` Shop durable, food-safe essentials from Green Fibre with delivery across India.`;
  const base = category.description ? category.description.trim() : "";
  if (base.length >= 135) return clampText(base, 158);
  if (base) {
    const joined = base.endsWith(".") ? `${base}${suffix}` : `${base}.${suffix}`;
    return clampText(joined, 158);
  }
  return clampText(
    `Shop eco-friendly ${category.name} crafted with rice husk bio-composites by Green Fibre. Food-safe design & durable essentials delivered across India.`,
    158,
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
