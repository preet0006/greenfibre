import { SITE_URL, getApiBase } from "@/lib/seo";

const STATIC_ROUTES = [
  { path: "", changeFrequency: "daily", priority: 1.0 },
  { path: "/shop", changeFrequency: "daily", priority: 0.9 },
  { path: "/gifts", changeFrequency: "weekly", priority: 0.9 },
  { path: "/gifts/gifts-under-1000", changeFrequency: "weekly", priority: 0.85 },
  { path: "/gifts/housewarming", changeFrequency: "weekly", priority: 0.85 },
  { path: "/about", changeFrequency: "weekly", priority: 0.7 },
  { path: "/sustainability", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "weekly", priority: 0.7 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "monthly", priority: 0.4 },
  { path: "/terms-and-conditions", changeFrequency: "monthly", priority: 0.4 },
  { path: "/shipping-policy", changeFrequency: "monthly", priority: 0.4 },
  { path: "/replacement-policy", changeFrequency: "monthly", priority: 0.4 },
];

export default async function sitemap() {
  const now = new Date();
  const staticEntries = STATIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  let productEntries = [];
  let categoryEntries = [];
  let blogEntries = [];

  try {
    const api = getApiBase();
    const [productsRes, categoriesRes, blogsRes] = await Promise.all([
      fetch(`${api}/product?limit=200`, { next: { revalidate: 3600 } }),
      fetch(`${api}/categories?includeEmpty=true`, { next: { revalidate: 3600 } }),
      fetch(`${api}/blogs`, { next: { revalidate: 3600 } }),
    ]);

    if (productsRes.ok) {
      const data = await productsRes.json();
      productEntries = (data.products || [])
        .filter((p) => p.slug && p.isActive !== false)
        .map((p) => ({
          url: `${SITE_URL}/shop/${p.slug}`,
          ...(p.updatedAt || p.createdAt
            ? { lastModified: new Date(p.updatedAt || p.createdAt) }
            : {}),
          changeFrequency: "weekly",
          priority: 0.8,
        }));
    }

    if (categoriesRes.ok) {
      const data = await categoriesRes.json();
      categoryEntries = (data.categories || [])
        .filter((c) => c.slug)
        .map((c) => ({
          url: `${SITE_URL}/shop?category=${encodeURIComponent(c.slug)}`,
          lastModified: c.updatedAt || c.createdAt ? new Date(c.updatedAt || c.createdAt) : now,
          changeFrequency: "weekly",
          priority: 0.85,
        }));
    }

    if (blogsRes.ok) {
      const data = await blogsRes.json();
      blogEntries = (data.blogs || [])
        .filter((b) => b.slug && b.isPublished !== false)
        .map((b) => ({
          url: `${SITE_URL}/blogs/${b.slug}`,
          ...(b.updatedAt || b.createdAt
            ? { lastModified: new Date(b.updatedAt || b.createdAt) }
            : {}),
          changeFrequency: "monthly",
          priority: 0.6,
        }));
    }
  } catch {
    // Sitemap still returns static routes if API is unavailable
  }

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
