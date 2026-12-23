import { getApiBase } from "@/lib/seo";

const API_URL = getApiBase();

export async function fetchAllCatalogProducts() {
  try {
    const res = await fetch(`${API_URL}/product?limit=50`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.products) ? data.products : [];
  } catch (err) {
    console.error("SSR gifts catalog fetch error:", err);
    return [];
  }
}

export function pickProductsBySlugs(allProducts, slugs) {
  const bySlug = new Map(allProducts.map((p) => [p.slug, p]));
  return slugs.map((slug) => bySlug.get(slug)).filter(Boolean);
}

export function getEffectiveProductPrice(product) {
  const disc = Number(product?.discountedPrice) || 0;
  const orig = Number(product?.originalPrice) || Number(product?.b2cPrice) || 0;
  if (disc > 0 && (orig === 0 || disc <= orig)) return disc;
  return orig || disc;
}

