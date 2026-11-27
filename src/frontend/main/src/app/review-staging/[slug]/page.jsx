import ProductStagingClient from "@/components/reviews/ProductStagingClient";

export const metadata = {
  title: "Product Review Staging Preview",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

import { getApiBase } from "@/lib/seo";

const API_URL = getApiBase();

async function getProduct(slug) {
  try {
    const res = await fetch(`${API_URL}/product/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.product || null;
  } catch {
    return null;
  }
}

export default async function ReviewStagingProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  return <ProductStagingClient slug={slug} initialProduct={product} />;
}

