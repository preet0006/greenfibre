import ProductDetailClient from "@/components/home/ProductDetailsClient";
import { SITE_NAME, SITE_URL, alternatesFor, clampText, getApiBase } from "@/lib/seo";

const API_URL = getApiBase();

async function getProduct(slug) {
  try {
    const res = await fetch(`${API_URL}/product/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.product || null;
  } catch (err) {
    console.error("SSR product fetch error:", err);
    return null;
  }
}

function buildProductTitle(product) {
  if (product.metaTitle) {
    return clampText(
      product.metaTitle.replace(/\s*\|\s*Green\s*Fibre$/i, ""),
      46,
    );
  }
  const catName = product.category?.name;
  const candidates = [
    catName
      ? `Buy ${product.name} – Eco ${catName} India`
      : `Buy ${product.name} – Eco Rice Husk India`,
    catName
      ? `${product.name} – Rice Husk ${catName}`
      : `${product.name} – Eco Home Essential`,
    catName ? `${product.name} – Eco ${catName}` : `${product.name} – Eco Rice Husk`,
    `Buy ${product.name} Online India`,
    product.name,
  ];
  // Layout appends " | Green Fibre" (14 chars); prefer 36-46 raw (50-60 rendered)
  const inSweetSpot = candidates.find((c) => c.length >= 36 && c.length <= 46);
  if (inSweetSpot) return inSweetSpot;
  return candidates.find((c) => c.length <= 46) || clampText(product.name, 46);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description:
        "This product may have been removed or the link is incorrect.",
      robots: { index: false, follow: false },
    };
  }

  const rawTitle = buildProductTitle(product);
  const categorySegment = product.category?.name
    ? ` in ${product.category.name}`
    : "";
  const description = clampText(
    product.metaDescription ||
      product.description ||
      `Buy ${product.name} online in India from ${SITE_NAME}. Crafted with rice husk bio-composite${categorySegment}.`,
    158,
  );

  const image =
    product.ogImage ||
    product.mainImage ||
    product.colors?.[0]?.images?.[0]?.original ||
    product.colors?.[0]?.images?.[0]?.card;

  const pagePath = `/shop/${slug}`;
  const canonicalUrl = product.canonicalUrl || `${SITE_URL}${pagePath}`;

  return {
    title: rawTitle,
    description,
    alternates: alternatesFor(canonicalUrl),
    robots: { index: true, follow: true },
    openGraph: {
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: image
        ? [{ url: image, width: 800, height: 800, alt: product.name }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  const productUrl = `${SITE_URL}/shop/${slug}`;
  const price = product
    ? Number(product.discountedPrice) > 0 &&
      Number(product.originalPrice) > Number(product.discountedPrice)
      ? Number(product.discountedPrice)
      : Number(product.discountedPrice) > 0
        ? Number(product.discountedPrice)
        : Number(product.originalPrice) || Number(product.b2cPrice) || 0
    : 0;

  const images = product
    ? [
        product.mainImage,
        ...(product.colors || []).flatMap((c) =>
          (c.images || []).map((i) => i.original || i.card),
        ),
      ].filter(Boolean)
    : [];

  const inStock = product
    ? product.colors?.some((c) => Number(c.stock) > 0) ||
      Number(product.totalStock) > 0 ||
      Number(product.stockQuantity) > 0
    : false;

  const reviewCount = Number(product?.reviewCount) || 0;
  const averageRating = Number(product?.averageRating) || 0;

  const productJsonLd = product
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "@id": `${productUrl}#product`,
            url: productUrl,
            name: product.name,
            description: product.description,
            sku: product.sku || slug,
            brand: {
              "@type": "Brand",
              name: SITE_NAME,
              url: SITE_URL,
            },
            ...(product.material ? { material: product.material } : {}),
            ...(product.category?.name
              ? { category: product.category.name }
              : {}),
            ...(images.length > 0 ? { image: [...new Set(images)] } : {}),
            offers: {
              "@type": "Offer",
              url: productUrl,
              priceCurrency: "INR",
              price,
              itemCondition: "https://schema.org/NewCondition",
              availability: inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              seller: { "@id": `${SITE_URL}/#organization` },
            },
            ...(reviewCount > 0 && averageRating > 0
              ? {
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: averageRating,
                    reviewCount,
                  },
                }
              : {}),
          },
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
              ...(product.category?.slug
                ? [
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: product.category.name,
                      item: `${SITE_URL}/shop?category=${encodeURIComponent(product.category.slug)}`,
                    },
                    {
                      "@type": "ListItem",
                      position: 4,
                      name: product.name,
                      item: productUrl,
                    },
                  ]
                : [
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: product.name,
                      item: productUrl,
                    },
                  ]),
            ],
          },
        ],
      }
    : null;

  return (
    <>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <ProductDetailClient slug={slug} initialProduct={product} />
    </>
  );
}
