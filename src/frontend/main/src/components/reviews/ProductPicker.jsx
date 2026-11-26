"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Leaf, Search, X } from "lucide-react";

/**
 * Downscale Cloudinary URLs for small thumbnails (40px-64px) so we don't
 * download full-resolution 1254px+ product PNGs/WEBPs into the dropdown.
 */
export function optimizeThumbnailUrl(url, size = 96, quality = "auto:low") {
  if (!url || typeof url !== "string") return "";
  const marker = "/image/upload/";
  if (url.includes("res.cloudinary.com") && url.includes(marker)) {
    const idx = url.indexOf(marker);
    const tail = url.slice(idx + marker.length);
    if (!/^(w_|c_|q_|f_)/.test(tail)) {
      return `${url.slice(0, idx + marker.length)}w_${size},h_${size},c_fill,q_${quality},f_auto/${tail}`;
    }
  }
  return url;
}

/**
 * Resolve product thumbnail URL cleanly from either live API product shape
 * or read-only OFFICIAL_PRODUCTS fallback shape without extra requests.
 */
export function resolveProductImage(product, size = 96, quality = "auto:low") {
  if (!product) return "";
  const raw =
    product.mainImage ||
    (Array.isArray(product.images) ? product.images[0] : "") ||
    product.colors?.[0]?.images?.[0]?.thumbnail ||
    product.colors?.[0]?.images?.[0]?.card ||
    product.colors?.[0]?.images?.[0]?.medium ||
    product.colors?.[0]?.images?.[0]?.original ||
    product.colors?.[0]?.images?.[0]?.url ||
    "";
  return optimizeThumbnailUrl(raw, size, quality);
}

function ProductThumb({ src, alt, boxClass, iconClass }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center ${boxClass}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt || "Product"}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <Leaf className={`text-gray-400 ${iconClass}`} aria-hidden="true" />
      )}
    </div>
  );
}

export default function ProductPicker({
  id = "review-product",
  name = "productId",
  products = [],
  value = "",
  onChange,
  loading = false,
  required = false,
  placeholder = "Choose a product",
}) {
  const listboxId = useId();
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const searchInputRef = useRef(null);
  const optionRefs = useRef(new Map());

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [flipUp, setFlipUp] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((p) => p._id === value) || null,
    [products, value],
  );

  // Filter by name or category name and group by category
  const { groupedSections, flatFiltered } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? products.filter((p) => {
          const pName = (p.name || "").toLowerCase();
          const cName = (p.category?.name || "").toLowerCase();
          return pName.includes(q) || cName.includes(q);
        })
      : products;

    const groupsMap = new Map();
    for (const product of filtered) {
      const catLabel = product.category?.name?.trim() || "Other Products";
      if (!groupsMap.has(catLabel)) {
        groupsMap.set(catLabel, []);
      }
      groupsMap.get(catLabel).push(product);
    }

    const sections = [];
    const flat = [];
    for (const [categoryName, items] of groupsMap.entries()) {
      sections.push({
        categoryName,
        items: items.map((item) => {
          const idx = flat.length;
          flat.push(item);
          return { product: item, flatIndex: idx };
        }),
      });
    }

    return { groupedSections: sections, flatFiltered: flat };
  }, [products, query]);

  // Compute desktop flip position when opening
  const updatePosition = () => {
    if (!triggerRef.current || typeof window === "undefined") return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    setFlipUp(spaceBelow < 335 && spaceAbove > spaceBelow);
  };

  const openMenu = (initialSearch = "") => {
    if (loading) return;
    updatePosition();
    setQuery(initialSearch);
    setOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    setQuery("");
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const selectItem = (product) => {
    onChange?.(product._id);
    closeMenu(true);
  };

  // Keep highlightedIndex synced cleanly
  useEffect(() => {
    if (!open) return;
    const selectedIdx = flatFiltered.findIndex((p) => p._id === value);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
  }, [open, query, flatFiltered, value]);

  // Focus search input when opening
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 20);
    return () => clearTimeout(timer);
  }, [open]);

  // Close on click outside (desktop) & reposition on window resize
  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        closeMenu(false);
      }
    };
    const handleResize = () => updatePosition();
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  // Scroll highlighted option into view
  useEffect(() => {
    if (!open) return;
    const el = optionRefs.current.get(highlightedIndex);
    el?.scrollIntoView({ block: "nearest" });
  }, [highlightedIndex, open]);

  const handleKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      } else if (
        e.key.length === 1 &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        openMenu(e.key);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
    } else if (e.key === "Tab") {
      closeMenu(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (flatFiltered.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % flatFiltered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (flatFiltered.length > 0) {
        setHighlightedIndex((prev) =>
          prev <= 0 ? flatFiltered.length - 1 : prev - 1,
        );
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatFiltered[highlightedIndex];
      if (target) {
        selectItem(target);
      }
    }
  };

  const activeDescendantId =
    open && flatFiltered[highlightedIndex]
      ? `${listboxId}-opt-${flatFiltered[highlightedIndex]._id}`
      : undefined;

  return (
    <div ref={wrapperRef} className="relative w-full min-w-0">
      {/* Hidden input keeps form name/value compatible */}
      <input type="hidden" name={name} value={value} required={required} />

      {/* Closed Combobox Trigger */}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={activeDescendantId}
        disabled={loading}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex h-12 w-full items-center justify-between gap-2.5 rounded-xl border bg-white text-left transition-all focus:outline-none focus:ring-2 focus:ring-green-600/20 disabled:cursor-wait disabled:bg-gray-50 ${
          open
            ? "border-green-600 ring-2 ring-green-600/20"
            : "border-gray-300 hover:border-gray-400 focus:border-green-600"
        } ${selectedProduct ? "px-1.5 py-1" : "px-3.5"}`}
      >
        {loading ? (
          <span className="text-sm text-gray-500">Loading products...</span>
        ) : selectedProduct ? (
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <ProductThumb
              src={resolveProductImage(selectedProduct, 80, "auto:low")}
              alt={selectedProduct.name}
              boxClass="h-10 w-10"
              iconClass="h-4 w-4"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900 leading-tight">
                {selectedProduct.name}
              </p>
              <p className="truncate text-[11px] text-gray-500 leading-tight mt-0.5">
                {selectedProduct.category?.name || "Green Fibre Product"}
              </p>
            </div>
          </div>
        ) : (
          <span className="truncate text-sm text-gray-400">{placeholder}</span>
        )}

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-gray-500 transition-transform duration-150 mr-1.5 ${
            open ? "rotate-180 text-green-600" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Open State: Mobile Bottom Sheet (< 768px) + Desktop Dropdown (>= 768px) */}
      {open && (
        <>
          {/* Mobile backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] md:hidden"
            onClick={() => closeMenu(false)}
            aria-hidden="true"
          />

          <div
            className={`fixed inset-x-0 bottom-0 z-50 flex max-h-[70vh] w-full flex-col overflow-hidden rounded-t-3xl border border-gray-200 bg-white shadow-2xl md:absolute md:inset-x-auto md:bottom-auto md:left-0 md:max-h-[320px] md:w-full md:rounded-2xl md:shadow-xl ${
              flipUp
                ? "md:bottom-full md:mb-1.5 md:top-auto"
                : "md:top-full md:mt-1.5"
            }`}
            onKeyDown={handleKeyDown}
          >
            {/* Mobile Sheet Handle & Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4 pt-3 pb-2 md:hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                Choose a Product
              </span>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                aria-label="Close product picker"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="border-b border-gray-100 p-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                  aria-label="Search products"
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50/70 pl-9 pr-8 text-sm text-gray-900 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-600/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Grouped Listbox */}
            <div
              id={listboxId}
              role="listbox"
              aria-label="Products"
              className="flex-1 overflow-y-auto overscroll-contain p-1.5"
            >
              {groupedSections.length === 0 ? (
                <div className="py-8 px-4 text-center text-sm text-gray-500">
                  No products found. Try another name.
                </div>
              ) : (
                groupedSections.map((section) => (
                  <div key={section.categoryName} className="mb-1.5 last:mb-0">
                    <div className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 rounded-md">
                      {section.categoryName}
                    </div>
                    <div className="mt-0.5 space-y-0.5">
                      {section.items.map(({ product, flatIndex }) => {
                        const isSelected = product._id === value;
                        const isHighlighted = flatIndex === highlightedIndex;
                        return (
                          <button
                            key={product._id}
                            id={`${listboxId}-opt-${product._id}`}
                            ref={(el) => {
                              if (el) optionRefs.current.set(flatIndex, el);
                              else optionRefs.current.delete(flatIndex);
                            }}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setHighlightedIndex(flatIndex)}
                            onClick={() => selectItem(product)}
                            className={`flex min-h-[56px] w-full items-center gap-3 rounded-xl px-2.5 py-1.5 text-left transition-colors ${
                              isHighlighted
                                ? "bg-green-50"
                                : isSelected
                                  ? "bg-green-50/60"
                                  : "hover:bg-green-50"
                            }`}
                          >
                            <ProductThumb
                              src={resolveProductImage(product, 96, "auto:low")}
                              alt={product.name}
                              boxClass="h-12 w-12"
                              iconClass="h-5 w-5"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-gray-900">
                                {product.name}
                              </p>
                              <p className="truncate text-xs text-gray-500">
                                {product.category?.name || "Green Fibre Product"}
                              </p>
                            </div>
                            {isSelected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-green-600"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

