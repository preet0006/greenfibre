"use client";

import { useEffect, useState } from "react";
import { Star, Loader2, ShieldCheck } from "lucide-react";

function StarRow({ rating, size = "sm" }) {
  const dim = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const rounded = Math.round(Number(rating) || 0);
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${dim} ${
            n <= rounded
              ? "fill-yellow-400 text-yellow-400"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

function PreviewReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);
  const text = review.text || review.comment || "";
  const isLong = text.length > 140;
  const author = review.name || review.user?.full_name || "Customer";
  const dateValue = review.date || review.createdAt;
  const isVerified = Boolean(review.isVerifiedBuyer || review.verified);

  return (
    <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-2xs">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-green-50 border border-green-100 text-sm font-semibold text-green-700">
          {author.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <p className="font-medium text-gray-900 text-sm truncate">
                {author}
              </p>
              {isVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700 border border-green-100 shrink-0">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              )}
            </div>

            {dateValue && (
              <span className="text-xs text-gray-500 whitespace-nowrap ml-auto">
                {new Date(dateValue).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            )}
          </div>

          <div className="mt-1">
            <StarRow rating={review.rating} size="sm" />
          </div>

          {text && (
            <div className="mt-2.5">
              <p
                className={`text-sm leading-relaxed text-gray-700 whitespace-pre-line break-words ${
                  !expanded ? "line-clamp-3 sm:line-clamp-none" : ""
                }`}
              >
                {text}
              </p>
              {isLong && (
                <button
                  type="button"
                  onClick={() => setExpanded(!expanded)}
                  className="mt-1 text-xs font-semibold text-green-700 hover:text-green-800 underline underline-offset-2 sm:hidden"
                >
                  {expanded ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Self-contained, reusable reviews display component.
 * Shows approved reviews and average rating for a product without modifying
 * any existing store or product-page logic.
 */
export default function ProductReviewsDisplay({
  productId,
  productSlug = "",
  title = "Verified Reviews",
  className = "",
}) {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      if (!productId && !productSlug) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (productId) params.set("productId", String(productId));
        if (productSlug) params.set("productSlug", String(productSlug));

        const res = await fetch(`/api/hidden-reviews?${params.toString()}`, {
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok || !data?.success) {
          throw new Error(data?.message || "Failed to load reviews");
        }
        if (active) {
          setReviews(Array.isArray(data.reviews) ? data.reviews : []);
          setAverageRating(Number(data.averageRating) || 0);
          setTotalCount(Number(data.totalCount) || 0);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load reviews");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [productId, productSlug]);

  return (
    <section
      className={`flex flex-col rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-xs min-w-0 ${className}`}
    >
      {/* Header Row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
        <h3 className="text-base font-bold text-gray-900">
          {title} ({totalCount})
        </h3>

        {totalCount > 0 && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
            <StarRow rating={averageRating} size="sm" />
            <span>{averageRating.toFixed(1)} / 5</span>
          </div>
        )}
      </div>

      {/* Top-aligned Body */}
      <div className="flex flex-col">
        {loading ? (
          <div className="flex items-center justify-center py-8 text-gray-500 text-sm gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-green-600" />
            <span>Loading reviews...</span>
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50/70 border border-red-100 p-4 text-center text-xs text-red-700">
            {error}
          </div>
        ) : reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50/70 py-8 px-4 text-center">
            <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
              <Star className="h-5 w-5 fill-green-600 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-700 max-w-xs">
              No reviews yet. Be the first to review this product.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {reviews.map((rev) => (
              <PreviewReviewCard key={rev.id || rev._id} review={rev} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
