"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import api from "@/lib/axios";
import { OFFICIAL_PRODUCTS } from "@/data/officialProducts";
import ProductPicker, {
  resolveProductImage,
} from "@/components/reviews/ProductPicker";
import {
  Star,
  Leaf,
  Loader2,
  Check,
  AlertCircle,
  Send,
  ShieldCheck,
  Compass,
  ExternalLink,
  RotateCcw,
} from "lucide-react";

function cleanClientInput(val, maxLen) {
  return String(val || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .slice(0, maxLen);
}

function SelectedPreviewStrip({ product }) {
  const thumb = resolveProductImage(product, 128, "auto:eco");
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [thumb]);

  return (
    <div className="mt-2 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50/40 p-2">
      <div className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-lg border border-green-200/70 bg-white flex items-center justify-center">
        {thumb && !imgFailed ? (
          <img
            src={thumb}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Leaf className="h-6 w-6 text-green-600/60" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-green-700">
          Reviewing Selected Product
        </p>
        <p className="truncate text-sm font-semibold text-gray-900">
          {product.name}
        </p>
        <p className="truncate text-xs text-gray-500">
          {product.category?.name || "Green Fibre Product"}
        </p>
      </div>
    </div>
  );
}

export default function HiddenReviewClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("product") || "";

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productSource, setProductSource] = useState("api");

  const [selectedProductId, setSelectedProductId] = useState("");
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  // Honeypot anti-spam trap (hidden from real users)
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadProducts() {
      setProductsLoading(true);
      try {
        const res = await api.get("/product", {
          params: { limit: 200, sort: "name" },
          silentToast: true,
        });
        const list = Array.isArray(res.data?.products)
          ? res.data.products.filter((p) => p?.isActive !== false)
          : [];
        if (active && list.length > 0) {
          setProducts(list);
          setProductSource("api");
          setProductsLoading(false);
          return;
        }
      } catch {
        // Fallback read-only to static catalog if API is unavailable locally
      }
      if (active) {
        setProducts(OFFICIAL_PRODUCTS);
        setProductSource("fallback");
        setProductsLoading(false);
      }
    }
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  // Optional ?product=<slug-or-id> pre-selection
  useEffect(() => {
    if (!initialParam || products.length === 0 || selectedProductId) return;
    const match = products.find(
      (p) =>
        p._id === initialParam ||
        p.slug?.toLowerCase() === initialParam.toLowerCase(),
    );
    if (match) {
      setSelectedProductId(match._id);
    }
  }, [initialParam, products, selectedProductId]);

  const selectedProduct = useMemo(
    () => products.find((p) => p._id === selectedProductId) || null,
    [products, selectedProductId],
  );

  const validate = () => {
    if (!selectedProduct) {
      return "Please select the product you want to review.";
    }
    const cleanName = cleanClientInput(name, 80).trim();
    if (cleanName.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (cleanName.length > 80) {
      return "Name cannot exceed 80 characters.";
    }
    if (rating < 1 || rating > 5) {
      return "Please select a star rating from 1 to 5.";
    }
    const cleanText = cleanClientInput(text, 1000).trim();
    if (cleanText.length < 10) {
      return "Please write at least 10 characters in your review.";
    }
    if (cleanText.length > 1000) {
      return "Review text cannot exceed 1000 characters.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      toast.error(validationError);
      return;
    }

    const cleanName = cleanClientInput(name, 80).trim();
    const cleanText = cleanClientInput(text, 1000).trim();

    setSubmitting(true);
    try {
      const payload = {
        productId: selectedProduct._id,
        productSlug: selectedProduct.slug || "",
        productName: selectedProduct.name || "",
        name: cleanName,
        rating,
        text: cleanText,
        website, // Honeypot
      };

      const res = await fetch("/api/hidden-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to submit review.");
      }

      toast.success("Review published!");
      setSubmittedReceipt({
        name: cleanName,
        rating,
        text: cleanText,
        productName: selectedProduct.name || "Green Fibre Product",
        productSlug: selectedProduct.slug || "",
      });
      setName("");
      setRating(0);
      setHoverRating(0);
      setText("");
      setWebsite("");
    } catch (err) {
      const msg = err.message || "Something went wrong. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleWriteAnother = () => {
    setSubmittedReceipt(null);
    setErrorMessage("");
  };

  const activeStars = hoverRating || rating;

  // ── Thank You Screen after Submission ─────────────────────────────────────
  if (submittedReceipt) {
    return (
      <div className="min-h-[calc(100vh-104px)] md:min-h-[calc(100vh-136px)] flex flex-col justify-center bg-gradient-to-b from-green-50/60 via-white to-white py-5 sm:py-8 overflow-x-clip">
        <div className="mx-auto w-full max-w-xl px-4 sm:px-6">
          <div className="rounded-3xl border border-green-100 bg-white p-6 sm:p-8 text-center shadow-sm">
            {/* Green Tick Icon */}
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 ring-8 ring-green-50">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-green-700 border border-green-100">
              <Leaf className="h-3 w-3" />
              Review Published
            </span>

            {/* Personalized Thank You Heading with Reviewer Name */}
            <h1
              className="mt-3 text-3xl sm:text-[34px] font-semibold text-gray-900 leading-tight"
              style={{
                fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              Thank You, {submittedReceipt.name}!
            </h1>

            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              Your feedback for{" "}
              <span className="font-semibold text-gray-900">
                {submittedReceipt.productName}
              </span>{" "}
              is now live on the product page.
            </p>

            {/* Submitted Review Summary Card */}
            <div className="mt-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-3.5 text-left">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1" aria-label={`${submittedReceipt.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= submittedReceipt.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-gray-500">
                  {submittedReceipt.rating} / 5
                </span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed break-words line-clamp-3">
                &ldquo;{submittedReceipt.text}&rdquo;
              </p>
            </div>

            {/* Action Buttons: Back to Explore + View Product */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-green-600 px-7 h-11 text-sm font-semibold text-white shadow-md transition-all hover:bg-green-700 hover:shadow-lg"
              >
                <Compass className="h-4 w-4" />
                <span>Back to Explore</span>
              </Link>

              {submittedReceipt.productSlug && (
                <Link
                  href={`/shop/${submittedReceipt.productSlug}`}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 h-11 text-sm font-semibold text-gray-800 transition-all hover:border-green-600 hover:text-green-700"
                >
                  <span>View Review on Product</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={handleWriteAnother}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-green-700 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Review another product</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-104px)] md:min-h-[calc(100vh-136px)] flex flex-col justify-center bg-gradient-to-b from-green-50/60 via-white to-white py-2.5 sm:py-3 overflow-x-clip">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        {/* Compact Hero Header */}
        <div className="mb-2.5 sm:mb-3 text-center">
          <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-green-100/80 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-green-800">
            <Leaf className="h-3 w-3 text-green-700" />
            <span>Customer Feedback</span>
          </div>
          <h1
            className="text-2xl sm:text-[30px] font-semibold text-gray-900 leading-tight"
            style={{
              fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)",
            }}
          >
            Share Your Experience
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-600">
            Select your Green Fibre product and tell us how it performs in your home.
          </p>
        </div>

        {/* Compact Form Card */}
        <div className="rounded-3xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm">
          {/* Compact validation banner strip (keeps height tight without jumps) */}
          {errorMessage && (
            <div
              role="alert"
              className="mb-2.5 flex w-full items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs text-red-800"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-600" />
              <p className="font-medium leading-snug">{errorMessage}</p>
            </div>
          )}

          {productSource === "fallback" && !productsLoading && !errorMessage && (
            <p className="mb-2 text-[11px] text-amber-700 px-0.5">
              Preview mode: loaded from read-only fallback catalog (API unavailable).
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-2.5 sm:space-y-3">
            {/* Honeypot field — hidden from humans, catches automated bots */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="review-website-hp">Leave this field empty</label>
              <input
                id="review-website-hp"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            {/* Row 1: Two-Column Grid on Desktop (ProductPicker left, Name right) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
              {/* Custom ProductPicker with Thumbnails */}
              <div className="min-w-0">
                <label
                  htmlFor="review-product"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                >
                  Select Product <span className="text-red-500">*</span>
                </label>

                <ProductPicker
                  id="review-product"
                  name="productId"
                  products={products}
                  value={selectedProductId}
                  onChange={setSelectedProductId}
                  loading={productsLoading}
                  required
                  placeholder="Choose a product"
                />

                {selectedProduct && (
                  <SelectedPreviewStrip product={selectedProduct} />
                )}
              </div>

              {/* Reviewer Name */}
              <div className="min-w-0">
                <label
                  htmlFor="reviewer-name"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                >
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="reviewer-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(cleanClientInput(e.target.value, 80))}
                  maxLength={80}
                  required
                  placeholder="e.g. Ananya Sharma"
                  className="w-full h-12 rounded-xl border border-gray-300 bg-white px-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20 transition-all"
                />
              </div>
            </div>

            {/* Row 2: Rating Stars + Tap-a-Star Text on One Slim Line */}
            <div>
              <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-gray-700">
                Rating <span className="text-red-500">*</span>
              </span>
              <div className="flex h-10 items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50/60 px-3.5">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      aria-label={`Rate ${starValue} star${starValue > 1 ? "s" : ""}`}
                      onMouseEnter={() => setHoverRating(starValue)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(starValue)}
                      className="rounded-md p-0.5 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-600"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          starValue <= activeStars
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-gray-200 text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-600 whitespace-nowrap">
                  {activeStars > 0 ? `${activeStars} / 5 Stars` : "Tap a star"}
                </span>
              </div>
            </div>

            {/* Row 3: Review Textarea (3 rows tall, full width) */}
            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label
                  htmlFor="review-text"
                  className="block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                >
                  Your Review <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-gray-400">
                  {text.length} / 1000
                </span>
              </div>
              <textarea
                id="review-text"
                rows={3}
                value={text}
                onChange={(e) => setText(cleanClientInput(e.target.value, 1000))}
                maxLength={1000}
                required
                placeholder="Tell us about product quality, finish, durability, or packaging (min 10 chars)..."
                className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20 transition-all"
              />
            </div>

            {/* Row 4: Submit Button + Inline Helper Text */}
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-0.5">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-gray-500">
                <ShieldCheck className="h-3.5 w-3.5 text-green-600 shrink-0" />
                <span>Your review will appear directly on the product page.</span>
              </div>

              <button
                type="submit"
                disabled={submitting || productsLoading}
                className="inline-flex w-full sm:w-auto h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-green-600 px-7 text-sm font-semibold text-white shadow-md transition-all hover:bg-green-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 shrink-0"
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
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
