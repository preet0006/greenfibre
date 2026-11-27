import BlogDetailClient from "./BlogDetailClient";
import { SITE_NAME, SITE_URL, alternatesFor, clampText, getApiBase } from "@/lib/seo";

const API_URL = getApiBase();

async function getBlog(slug) {
  try {
    const res = await fetch(`${API_URL}/blogs/${encodeURIComponent(slug)}`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.blog || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) {
    return {
      title: "Article Not Found",
      description: "This article could not be found on Green Fibre.",
      robots: { index: false, follow: false },
    };
  }

  const rawTitle = clampText(
    (blog.metaTitle || blog.title || "Sustainability Article").replace(
      /\s*\|\s*Green\s*Fibre$/i,
      "",
    ),
    46,
  );
  const description = clampText(
    blog.metaDescription ||
      blog.excerpt ||
      `Read ${blog.title} on the Green Fibre sustainable living blog.`,
    158,
  );
  const image =
    blog.ogImage ||
    (typeof blog.coverImage === "string"
      ? blog.coverImage
      : blog.coverImage?.large || blog.coverImage?.original) ||
    `${SITE_URL}/home-about.jpg`;
  const pageUrl = `${SITE_URL}/blogs/${slug}`;

  return {
    title: rawTitle,
    description,
    alternates: alternatesFor(pageUrl),
    robots: { index: true, follow: true },
    openGraph: {
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      url: pageUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "article",
      ...(blog.createdAt ? { publishedTime: blog.createdAt } : {}),
      ...(blog.updatedAt ? { modifiedTime: blog.updatedAt } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: blog.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${rawTitle} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  const pageUrl = `${SITE_URL}/blogs/${slug}`;
  const image = blog
    ? blog.ogImage ||
      (typeof blog.coverImage === "string"
        ? blog.coverImage
        : blog.coverImage?.large || blog.coverImage?.original)
    : null;

  const jsonLd = blog
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${pageUrl}#article`,
          mainEntityOfPage: pageUrl,
          headline: blog.title,
          description: blog.metaDescription || blog.excerpt,
          ...(image ? { image: [image] } : {}),
          ...(blog.createdAt ? { datePublished: blog.createdAt } : {}),
          ...(blog.updatedAt || blog.createdAt
            ? { dateModified: blog.updatedAt || blog.createdAt }
            : {}),
          author: blog.author?.full_name
            ? { "@type": "Person", name: blog.author.full_name }
            : { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-IN",
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blogs",
              item: `${SITE_URL}/blogs`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: blog.title,
              item: pageUrl,
            },
          ],
        },
      ]
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BlogDetailClient />
    </>
  );
}
