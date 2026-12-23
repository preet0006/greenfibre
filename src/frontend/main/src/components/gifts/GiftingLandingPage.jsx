import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Leaf, Truck, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";

function getProductImage(product) {
  return (
    product?.mainImage ||
    product?.colors?.[0]?.images?.[0]?.card ||
    product?.colors?.[0]?.images?.[0]?.original ||
    product?.images?.[0] ||
    "/greenfiber-logo.png"
  );
}

function getEffectivePrice(product) {
  const disc = Number(product?.discountedPrice) || 0;
  const orig = Number(product?.originalPrice) || Number(product?.b2cPrice) || 0;
  if (disc > 0 && (orig === 0 || disc <= orig)) return { price: disc, original: orig };
  return { price: orig || disc, original: orig };
}

export default function GiftingLandingPage({
  badge,
  h1,
  intro,
  products = [],
  productNotes = {},
  sections = [],
  faqs = [],
  siblingLinks = [],
  breadcrumbs = [],
}) {
  return (
    <div className="bg-white pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Breadcrumb (hidden visually; JSON-LD BreadcrumbList handles structured navigation) */}
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            aria-hidden="true"
            className="hidden !mb-0 text-xs text-gray-500"
            style={{ display: "none" }}
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.href || crumb.label} className="flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-green-700 transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-gray-800">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Hero */}
        <header className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/40 p-6 sm:p-10 lg:p-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              <Gift className="h-3.5 w-3.5" /> {badge}
            </span>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-gray-900 leading-tight"
              style={{ fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)" }}
            >
              {h1}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-gray-600">{intro}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium text-gray-700">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-green-700" /> Free Pan-India Delivery on Every Order
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="h-4 w-4 text-green-700" /> Rice Husk &amp; Crop-Waste BioDur
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-green-700" /> Food-Contact Safe Materials
              </span>
            </div>

            {siblingLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-3">
                {siblingLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-semibold text-emerald-900 hover:border-green-600 hover:text-green-700 transition-colors"
                  >
                    {link.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Product Grid */}
        <section aria-labelledby="gift-grid-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2
                id="gift-grid-heading"
                className="text-2xl sm:text-3xl font-semibold text-gray-900"
                style={{ fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)" }}
              >
                Shop Curated Rice Husk Gifts
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Direct pricing in INR with free shipping across India on every single order.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800"
            >
              Browse Full Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const { price, original } = getEffectivePrice(product);
              const imgUrl = getProductImage(product);
              const note = productNotes[product.slug] || product.description || "";
              return (
                <article
                  key={product._id || product.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-all hover:border-green-300 hover:shadow-md"
                >
                  <Link
                    href={`/shop/${product.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${product.name} — Green Fibre rice husk gift`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-2">
                      {product.category?.name && (
                        <p className="text-[11px] font-bold uppercase tracking-wider text-green-700">
                          {product.category.name}
                        </p>
                      )}
                      <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                        <Link
                          href={`/shop/${product.slug}`}
                          className="hover:text-green-700 transition-colors"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-gray-600 line-clamp-3">
                        {note}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{Number(price).toLocaleString("en-IN")}
                        </span>
                        {original > price && (
                          <span className="text-xs text-gray-400 line-through">
                            ₹{Number(original).toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/shop/${product.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-green-700 transition-colors"
                      >
                        View Gift <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Editorial Guide Sections (hidden visually while keeping markup intact) */}
        {sections.length > 0 && (
          <section
            aria-hidden="true"
            className="hidden !mt-0 !mb-0 grid-cols-1 lg:grid-cols-2 gap-8 rounded-3xl border border-gray-100 bg-gray-50/70 p-6 sm:p-10"
            style={{ display: "none" }}
          >
            {sections.map((sec) => (
              <div key={sec.heading} className="space-y-3">
                <h2
                  className="text-xl sm:text-2xl font-semibold text-gray-900"
                  style={{ fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)" }}
                >
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-gray-700">
                    {para}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="h-4 w-4 text-green-700 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* FAQs (hidden visually while keeping markup intact) */}
        {faqs.length > 0 && (
          <section
            aria-labelledby="gift-faq-heading"
            aria-hidden="true"
            className="hidden !mt-0 !mb-0 space-y-6"
            style={{ display: "none" }}
          >
            <h2
              id="gift-faq-heading"
              className="text-2xl sm:text-3xl font-semibold text-gray-900"
              style={{ fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-gray-200 bg-white p-5 space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                    {item.q}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* B2B Bulk CTA linking to trade.greenfibre.org */}
        <section className="rounded-3xl bg-gray-900 px-6 py-8 sm:px-10 sm:py-10 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Building2 className="h-4 w-4" /> Bulk &amp; Corporate Orders — B2B Portal
              </span>
              <h2
                className="text-2xl sm:text-3xl font-semibold text-white"
                style={{ fontFamily: "var(--font-cormorant, 'Cormorant Garamond', serif)" }}
              >
                Need Bulk Gifting, GST Invoicing or Custom Laser Engraving?
              </h2>
              <p className="text-sm leading-relaxed text-gray-300">
                greenfibre.org is our retail store for individual and family gift orders shipped free across India. For office gifting, festive corporate hampers, or custom laser engraving available on{" "}
                <a
                  href="https://trade.greenfibre.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-emerald-300 hover:text-emerald-200"
                >
                  trade.greenfibre.org
                </a>
                , head over to our dedicated B2B trade portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://trade.greenfibre.org/corporate-gifting"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-gray-950 hover:bg-emerald-400 transition-colors"
              >
                Corporate Gifting Portal <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://trade.greenfibre.org/diwali-corporate-gifts"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-emerald-300 hover:text-emerald-200 transition-colors"
              >
                Bulk Diwali Hampers
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

