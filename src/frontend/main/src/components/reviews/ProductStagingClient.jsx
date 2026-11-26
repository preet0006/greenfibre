"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/axios";
import { OFFICIAL_PRODUCTS } from "@/data/officialProducts";
import ProductReviewsDisplay from "@/components/reviews/ProductReviewsDisplay";
import {
  ArrowLeft,
  Camera,
  ExternalLink,
  Leaf,
  Loader2,
  Send,
  Star,
  X,
} from "lucide-react";

/**
 * Visual-only staging preview of the "Write a Review" right card matching
 * the exact target aesthetic for /review-staging/[slug].
 */
function StagingWriteReviewCard({ productSlug, productId }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [previews, setPreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef(null);

  const handleImages = (files) => {
    const picked = Array.from(files || []).slice(0, 5 - previews.length);
    if (picked.length === 0) return;
    setPreviews((prev) => [
      ...prev,
      ...picked.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const removePreview = (idx) => {
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePreviewSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
    }, 500);
  };

  const activeStars = hoverRating || rating;

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-xs min-w-0">
      {/* Header Row */}
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-gray-100 pb-3">
        <h3 className="text-base font-bold text-gray-900">Write a Review</h3>
        <Link
          href={`/review?product=${encodeURIComponent(productSlug || productId || "")}`}
          className="text-xs font-semibold text-green-700 hover:text-green-800 hover:underline whitespace-nowrap"
        >
          Open Guest Review Form
        </Link>
      </div>

      {/* Form Content (top aligned) */}
      <form onSubmit={handlePreviewSubmit} className="space-y-4">
        {/* Rating */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Your Rating <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const isSelected = star <= rating;
              const isHovered = hoverRating > 0 && star <= hoverRating;
              return (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} stars`}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-0.5 rounded-md transition-transform duration-150 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-600/40"
                >
                  <Star
                    className={`h-7 w-7 transition-colors duration-150 ${
                      isHovered
                        ? "fill-yellow-400 text-yellow-400"
                        : isSelected && activeStars === rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Textarea */}
        <div>
          <label
            htmlFor="staging-review-comment"
            className="mb-2 block text-sm font-medium text-gray-900"
          >
            Your Review
          </label>
          <textarea
            id="staging-review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Share your thoughts about this product..."
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base sm:text-sm outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
          />
        </div>

        {/* Photos (Optional) */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Photos (Optional)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {previews.map((src, idx) => (
              <div key={idx} className="relative h-16 w-16 shrink-0">
                <img
                  src={src}
                  alt={`Preview ${idx + 1}`}
                  className="h-full w-full rounded-lg border border-gray-200 object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePreview(idx)}
                  aria-label="Remove photo"
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-xs hover:bg-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {previews.length < 5 && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 transition-colors hover:border-green-600 hover:bg-green-50 hover:text-green-600"
              >
                <Camera className="h-5 w-5" />
                <span className="mt-0.5 text-xs font-medium">Add</span>
              </button>
            )}
            <p className="text-xs text-gray-500">Up to 5 photos</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleImages(e.target.files)}
            />
          </div>
        </div>

        {/* Submit Button — clearly clickable, disabled style only while submitting */}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Review</span>
            </>
          )}
        </button>

        <p className="text-xs text-gray-500">
          Your review will be published after approval.
        </p>
      </form>
    </div>
  );
}

export default function ProductStagingClient({ slug, initialProduct = null }) {
  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(!initialProduct);

  useEffect(() => {
    if (initialProduct) return;
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await api.get(`/product/${slug}`, { silentToast: true });
        if (active && res.data?.product) {
          setProduct(res.data.product);
          setLoading(false);
          return;
        }
      } catch {
        // Fallback read-only to static catalog for offline preview
      }
      const fallback = OFFICIAL_PRODUCTS.find(
        (p) => p.slug === slug || p._id === slug,
      );
      if (active) {
        setProduct(fallback || null);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug, initialProduct]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center gap-2 text-sm text-gray-500">
        <Loader2 className="h-5 w-5 animate-spin text-green-600" />
        <span>Loading staging product preview...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1
          className="text-3xl font-semibold text-gray-900"
          style={{
            fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
          }}
        >
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Could not find a product matching &ldquo;{slug}&rdquo;.
        </p>
        <Link
          href="/review"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Review Form
        </Link>
      </div>
    );
  }

  const image =
    product.mainImage ||
    product.colors?.[0]?.images?.[0]?.large ||
    product.colors?.[0]?.images?.[0]?.original ||
    product.colors?.[0]?.images?.[0]?.card ||
    "";

  const orig = Number(product.originalPrice) || 0;
  const disc = Number(product.discountedPrice) || 0;
  const displayPrice = disc > 0 ? disc : orig;

  return (
    <div className="min-h-screen bg-white py-8 sm:py-12 overflow-x-clip">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Staging Preview Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 font-bold uppercase tracking-wider text-[10px] shrink-0">
              Staging Preview
            </span>
            <span className="break-words">
              Visual review section preview without altering your live product page.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/review?product=${encodeURIComponent(product.slug || product._id)}`}
              className="font-semibold text-green-700 hover:underline whitespace-nowrap"
            >
              Submit a Review
            </Link>
            <Link
              href={`/shop/${product.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-gray-700 hover:underline whitespace-nowrap"
            >
              Live Product Page
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Product Summary Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center rounded-3xl border border-gray-100 bg-gray-50/40 p-4 sm:p-8">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white border border-gray-200">
            {image ? (
              <Image
                src={image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 480px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-green-600">
                <Leaf className="h-10 w-10" />
              </div>
            )}
          </div>

          <div className="space-y-4 min-w-0">
            {product.category?.name && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                <Leaf className="h-3 w-3" />
                {product.category.name}
              </span>
            )}
            <h1
              className="text-3xl sm:text-4xl font-semibold text-gray-900 break-words"
              style={{
                fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              {product.name}
            </h1>
            {displayPrice > 0 && (
              <p className="text-2xl font-bold text-gray-900">
                ₹{displayPrice.toLocaleString("en-IN")}
                {disc > 0 && orig > disc && (
                  <span className="ml-2.5 text-base font-normal text-gray-400 line-through">
                    ₹{orig.toLocaleString("en-IN")}
                  </span>
                )}
              </p>
            )}
            {product.description && (
              <p className="text-sm leading-relaxed text-gray-600 line-clamp-4">
                {product.description}
              </p>
            )}
          </div>
        </div>

        {/* Two-Column Customer Reviews & Feedback Staging Section */}
        <div id="reviews" className="mt-10 sm:mt-14 scroll-mt-28 md:scroll-mt-40">
          <h2
            className="mb-4 sm:mb-6 text-[22px] sm:text-2xl lg:text-3xl font-semibold text-gray-900 scroll-mt-28 md:scroll-mt-40"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            Customer Reviews & Feedback
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-start">
            {/* LEFT CARD: Verified Reviews (N) */}
            <ProductReviewsDisplay
              productId={product._id}
              productSlug={product.slug}
              title="Verified Reviews"
            />

            {/* RIGHT CARD: Write a Review */}
            <StagingWriteReviewCard
              productSlug={product.slug}
              productId={product._id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
