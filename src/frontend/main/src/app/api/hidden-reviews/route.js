/**
 * PREVIEW ONLY — NOT FOR PRODUCTION
 * Next.js Route Handler for the hidden review preview (/review & /review-staging/[slug]).
 * Writes to local JSON (data/hidden-reviews.preview.json) so zero existing files are touched.
 */
import { NextResponse } from "next/server";
import {
  createPreviewReview,
  getApprovedReviewsForProduct,
  sanitizePlainText,
} from "@/lib/hiddenReviewsStore";

export const dynamic = "force-dynamic";

// Simple in-memory preview rate limiter (max 8 submissions / 10 mins per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip) || [];
  const recent = entry.filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId") || "";
    const productSlug = searchParams.get("productSlug") || "";

    if (!productId && !productSlug) {
      return NextResponse.json(
        { success: false, message: "productId or productSlug is required" },
        { status: 400 },
      );
    }

    const result = getApprovedReviewsForProduct(productId, productSlug);
    return NextResponse.json({
      success: true,
      previewOnly: true,
      ...result,
    });
  } catch (err) {
    console.error("Preview GET /api/hidden-reviews error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to load reviews" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for") || "";
    const ip = forwarded.split(",")[0].trim() || "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many review submissions. Please wait a few minutes and try again.",
        },
        { status: 429 },
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload" },
        { status: 400 },
      );
    }

    // Honeypot spam check (bots often fill hidden fields like `website`)
    if (body?.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Thank you! Your review has been published.",
        },
        { status: 201 },
      );
    }

    const productId = sanitizePlainText(body?.productId, 120);
    const productSlug = sanitizePlainText(body?.productSlug, 160);
    const productName = sanitizePlainText(body?.productName, 160);
    const name = sanitizePlainText(body?.name, 80);
    const text = sanitizePlainText(body?.text, 1000);
    const rating = Number(body?.rating);

    if (!productId) {
      return NextResponse.json(
        { success: false, message: "Please select a product." },
        { status: 400 },
      );
    }

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { success: false, message: "Name must be between 2 and 80 characters." },
        { status: 400 },
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, message: "Please choose a star rating between 1 and 5." },
        { status: 400 },
      );
    }

    if (text.length < 10 || text.length > 1000) {
      return NextResponse.json(
        {
          success: false,
          message: "Review text must be between 10 and 1000 characters.",
        },
        { status: 400 },
      );
    }

    const saved = createPreviewReview({
      productId,
      productSlug,
      productName,
      name,
      rating,
      text,
    });

    return NextResponse.json(
      {
        success: true,
        previewOnly: true,
        message: "Thank you! Your review is now live.",
        review: {
          id: saved.id,
          productId: saved.productId,
          status: saved.status,
          date: saved.date,
        },
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("Preview POST /api/hidden-reviews error:", err);
    return NextResponse.json(
      { success: false, message: "Could not submit review. Please try again." },
      { status: 500 },
    );
  }
}

