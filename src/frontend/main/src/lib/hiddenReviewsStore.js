/**
 * PREVIEW ONLY — NOT FOR PRODUCTION
 * ---------------------------------------------------------------------------
 * Local file-based storage helper for the hidden review preview (/review).
 * Stored in `data/hidden-reviews.preview.json` (outside `public/`, so it is
 * NOT served statically). Switch to the Express + MongoDB patch for live use.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "hidden-reviews.preview.json");

const FILE_HEADER_WARNING =
  "PREVIEW ONLY — NOT FOR PRODUCTION. Submitted reviews are published immediately with status: 'approved' for preview on /review-staging/[slug].";

/**
 * Strip control characters and angle brackets / dangerous HTML sequences.
 * React escapes rendered text automatically; this provides defense-in-depth
 * on stored values as well.
 */
export function sanitizePlainText(input, maxLength = 1000) {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function ensureStoreFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ _warning: FILE_HEADER_WARNING, reviews: [] }, null, 2),
      "utf8",
    );
  }
}

export function readPreviewReviews() {
  ensureStoreFile();
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) return parsed;
  return Array.isArray(parsed?.reviews) ? parsed.reviews : [];
}

function writePreviewReviews(reviews) {
  ensureStoreFile();
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify({ _warning: FILE_HEADER_WARNING, reviews }, null, 2),
    "utf8",
  );
}

export function createPreviewReview({
  productId,
  productSlug = "",
  productName = "",
  name,
  rating,
  text,
}) {
  const reviews = readPreviewReviews();
  const record = {
    id: `prev_${crypto.randomUUID()}`,
    productId: sanitizePlainText(productId, 120),
    productSlug: sanitizePlainText(productSlug, 160),
    productName: sanitizePlainText(productName, 160),
    name: sanitizePlainText(name, 80),
    rating: Number(rating),
    text: sanitizePlainText(text, 1000),
    date: new Date().toISOString(),
    status: "approved", // Published directly without approval
  };

  reviews.unshift(record);
  writePreviewReviews(reviews);
  return record;
}

export function getApprovedReviewsForProduct(productId, productSlug) {
  const all = readPreviewReviews();
  const idStr = sanitizePlainText(productId || "", 120);
  const slugStr = sanitizePlainText(productSlug || "", 160);

  const approved = all.filter((r) => {
    if (r.status !== "approved") return false;
    if (idStr && r.productId === idStr) return true;
    if (slugStr && r.productSlug && r.productSlug === slugStr) return true;
    return false;
  });

  const totalCount = approved.length;
  const averageRating =
    totalCount > 0
      ? Number(
          (
            approved.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
            totalCount
          ).toFixed(1),
        )
      : 0;

  return {
    reviews: approved.map(({ id, productId: pid, productSlug: pslug, productName, name, rating, text, date, status }) => ({
      id,
      productId: pid,
      productSlug: pslug,
      productName,
      name,
      rating,
      text,
      date,
      status,
    })),
    totalCount,
    averageRating,
  };
}

