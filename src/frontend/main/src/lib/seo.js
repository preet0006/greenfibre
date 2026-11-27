/**
 * Shared SEO constants and helpers (SEO-layer only, no UI side effects).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://greenfibre.org"
).replace(/\/+$/, "");

export const SITE_NAME = "Green Fibre";
export const LEGAL_NAME = "Charvik Moulds and Products Private Limited";
export const ALTERNATE_NAMES = ["Greenfibre", "GreenFibre"];

export const BRAND_CONTACT = {
  email: "info@greenfibre.org",
  telephone: "+91-9217328777",
  streetAddress: "Plot no: 334, Udyog Kendra 2, Ecotech III",
  addressLocality: "Greater Noida",
  addressRegion: "Uttar Pradesh",
  postalCode: "201306",
  addressCountry: "IN",
};

export const BRAND_SOCIALS = [
  "https://www.instagram.com/greenfibre_4/",
  "https://www.facebook.com/profile.php?id=100064103706224",
  "https://x.com/greenfibre01",
];

export function getApiBase() {
  const raw =
    process.env.NEXT_PUBLIC_API_URL || "https://api.greenfibre.org";
  const cleaned = raw.replace(/\/+$/, "");
  return cleaned.endsWith("/api") ? cleaned : `${cleaned}/api`;
}

export function buildUrl(path = "") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function alternatesFor(pathOrUrl = "/") {
  const url = pathOrUrl.startsWith("http")
    ? pathOrUrl
    : buildUrl(pathOrUrl);
  return {
    canonical: url,
    languages: {
      "en-IN": url,
      "x-default": url,
    },
  };
}

export function clampText(text, maxLen = 160) {
  if (!text || typeof text !== "string") return "";
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced}`.trim();
}
