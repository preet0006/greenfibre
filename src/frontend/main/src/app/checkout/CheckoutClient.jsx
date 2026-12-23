"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useCartStore from "@/store/useCartStore";
import useAddressStore from "@/store/useAddressStore";
import useOrderStore from "@/store/useOrderStore";
import useUserStore from "@/store/useUserStore";
import useRewardStore from "@/store/useRewardStore";
import api from "@/lib/axios";
import RedeemToggle from "@/components/rewards/RedeemToggle";
import CheckoutBreakdown from "@/components/rewards/CheckoutBreakdown";
import { loadRazorpayScript } from "@/utils/loadRazorpay";
import toast from "react-hot-toast";
import {
  ShoppingCart,
  MapPin,
  Plus,
  Check,
  ChevronRight,
  Package,
  Loader2,
  AlertCircle,
  Truck,
  ShieldCheck,
  CreditCard,
  Edit,
  Tag,
  X,
  Leaf,
  Building2,
  RefreshCw,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────────
function formatPrice(n) {
  return `₹${Number(n).toLocaleString("en-IN")}`;
}

// Indian states for address form
const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

// ── Address Modal ─────────────────────────────────────────────
function AddressModal({ isOpen, onClose, onSave, editAddress = null }) {
  const user = useUserStore((s) => s.user);
  const [form, setForm] = useState({
    addressType: "shipping",
    fullName: "",
    companyName: "",
    streetAddress: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    email: "",
    isDefault: false,
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (editAddress) {
      setForm(editAddress);
    } else {
      setForm({
        addressType: "shipping",
        fullName: user?.full_name || "",
        companyName: "",
        streetAddress: "",
        landmark: "",
        city: "",
        state: "",
        pincode: "",
        phone: user?.phone || "",
        email: user?.email || "",
        isDefault: false,
      });
    }
    setErrors({});
  }, [editAddress, isOpen, user]);

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      newErrors.fullName = "Full name is required (min 2 characters)";
    if (!form.streetAddress.trim())
      newErrors.streetAddress = "Street address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state) newErrors.state = "State is required";
    if (!/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Valid 6-digit pincode required";
    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Valid 10-digit phone number required";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Valid email required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    await onSave(form);
    setSaving(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/60 backdrop-blur-sm p-3 sm:p-6">
        {/* Backdrop click to close */}
        <div
          className="fixed inset-0"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 flex flex-col w-full max-w-lg sm:max-w-xl max-h-[92dvh] sm:max-h-[88vh] rounded-2xl bg-white shadow-2xl overflow-hidden border border-gray-100 my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="shrink-0 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {editAddress ? "Edit Address" : "Add New Address"}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Please provide accurate shipping details for delivery
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 sm:space-y-5 overscroll-contain">
              {/* Address Type */}
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                  Address Type
                </label>
                <div className="flex gap-3">
                  {["shipping", "billing"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm({ ...form, addressType: type })}
                      className={`flex-1 rounded-xl border-2 py-2 text-xs sm:text-sm font-semibold capitalize transition-all ${
                        form.addressType === type
                          ? "border-green-600 bg-green-50 text-green-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Name & Company */}
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.fullName
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                    placeholder="Enter full name"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.fullName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.companyName}
                    onChange={(e) =>
                      setForm({ ...form, companyName: e.target.value })
                    }
                    className="h-11 sm:h-12 w-full rounded-xl border border-gray-200 bg-gray-50/30 px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:border-green-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green-500/10"
                    placeholder="Company name"
                  />
                </div>
              </div>

              {/* Street Address (Flat / House / Road / Street) */}
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                  Flat, House No., Building, Street Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.streetAddress}
                  onChange={(e) =>
                    setForm({ ...form, streetAddress: e.target.value })
                  }
                  rows={2}
                  className={`w-full min-h-[85px] sm:min-h-[95px] rounded-xl border px-3.5 sm:px-4 py-2.5 sm:py-3 text-base sm:text-sm leading-relaxed transition-all focus:outline-none focus:ring-4 resize-none ${
                    errors.streetAddress
                      ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                      : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                  }`}
                  placeholder="Flat / House / Apartment No., Building Name, Street / Road, Area"
                />
                {errors.streetAddress && (
                  <p className="mt-1 text-xs font-medium text-red-500">
                    {errors.streetAddress}
                  </p>
                )}
              </div>

              {/* Landmark */}
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                  Nearby Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={form.landmark}
                  onChange={(e) =>
                    setForm({ ...form, landmark: e.target.value })
                  }
                  className="h-11 sm:h-12 w-full rounded-xl border border-gray-200 bg-gray-50/30 px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:border-green-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green-500/10"
                  placeholder="E.g., Near City Mall, Opp. Metro Pillar 42"
                />
              </div>

              {/* City, State, Pincode */}
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.city
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                    placeholder="City"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.city}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    State <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) =>
                      setForm({ ...form, state: e.target.value })
                    }
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.state
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                  >
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.state}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    Pincode <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.pincode}
                    onChange={(e) =>
                      setForm({ ...form, pincode: e.target.value })
                    }
                    maxLength={6}
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.pincode
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                    placeholder="123456"
                  />
                  {errors.pincode && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    maxLength={10}
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.phone
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                    placeholder="10-digit number"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-gray-700">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className={`h-11 sm:h-12 w-full rounded-xl border px-3.5 sm:px-4 py-2.5 text-base sm:text-sm transition-all focus:outline-none focus:ring-4 ${
                      errors.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20"
                        : "border-gray-200 bg-gray-50/30 focus:border-green-600 focus:bg-white focus:ring-green-500/10"
                    }`}
                    placeholder="email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Default checkbox */}
              <label className="flex cursor-pointer items-center gap-3 pt-1">
                <input
                  type="checkbox"
                  checked={form.isDefault}
                  onChange={(e) =>
                    setForm({ ...form, isDefault: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-2 focus:ring-green-500"
                />
                <span className="text-xs sm:text-sm font-medium text-gray-700">
                  Set as default {form.addressType} address
                </span>
              </label>
            </div>

            {/* Sticky Actions Footer */}
            <div className="shrink-0 border-t border-gray-100 bg-gray-50/90 backdrop-blur-sm px-5 py-3.5 sm:px-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 hover:border-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-xl bg-green-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow disabled:opacity-50"
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </span>
                ) : editAddress ? (
                  "Update Address"
                ) : (
                  "Save Address"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ── Address card ──────────────────────────────────────────────
function AddressCard({ address, selected, onSelect, onEdit }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all ${
        selected
          ? "border-green-600 bg-green-50"
          : "border-gray-200 bg-white hover:border-green-200"
      }`}
      onClick={onSelect}
    >
      {/* Select indicator */}
      <div
        className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
          selected
            ? "border-green-600 bg-green-600"
            : "border-gray-300 bg-white"
        }`}
      >
        {selected && <Check className="h-3 w-3 text-white" />}
      </div>

      <div className="pr-10 pb-1">
        {/* Type badge */}
        <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
              address.addressType === "shipping"
                ? "bg-blue-100 text-blue-700"
                : "bg-purple-100 text-purple-700"
            }`}
          >
            {address.addressType}
          </span>
          {address.isDefault && (
            <span className="rounded-md bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-700">
              Default
            </span>
          )}
        </div>

        {/* Name */}
        <p className="font-semibold text-sm sm:text-base text-gray-900 break-words">{address.fullName}</p>

        {/* Address */}
        <p className="mt-1 text-xs sm:text-sm text-gray-600 break-words leading-relaxed">
          {address.streetAddress}
          {address.landmark && `, ${address.landmark}`}
        </p>
        <p className="text-xs sm:text-sm text-gray-600 break-words leading-relaxed">
          {address.city}, {address.state} - {address.pincode}
        </p>

        {/* Contact */}
        <p className="mt-1.5 text-xs sm:text-sm font-medium text-gray-700">
          {address.phone}
        </p>
      </div>

      {/* Edit button */}
      <button
        type="button"
        aria-label="Edit address"
        onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}
        className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-all hover:border-green-200 hover:bg-green-50 hover:text-green-600"
      >
        <Edit className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}

// ── Cart summary item ─────────────────────────────────────────
function CartSummaryItem({ item }) {
  const product = item.product;
  let imgSrc = null;
  if (product?.colors && product.colors[item.colorIndex]) {
    const colorVariant = product.colors[item.colorIndex];
    const colorImages = colorVariant?.images;
    if (colorImages && colorImages.length > 0) {
      const firstImage = colorImages[0];
      imgSrc = typeof firstImage === "string" ? firstImage : firstImage?.card || firstImage?.thumbnail || firstImage?.original;
    }
  }
  imgSrc = imgSrc || product?.thumbnail || product?.image || product?.mainImage || null;
  const unitPrice = item.price || 0;
  const origPrice = product?.originalPrice || 0;
  const hasDiscount = origPrice > unitPrice;

  return (
    <div className="flex gap-3">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Package className="h-5 w-5 text-gray-300" />
          </div>
        )}
        <div className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">
          {item.quantity}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 line-clamp-2">
          {product.name}
        </p>
        {item.colorName && (
          <div className="mt-1 flex items-center gap-1.5">
            {item.colorHex && (
              <div
                className="h-3 w-3 rounded-full border border-gray-200"
                style={{ backgroundColor: item.colorHex }}
              />
            )}
            <span className="text-xs text-gray-500">{item.colorName}</span>
          </div>
        )}
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-bold text-green-600">
            {formatPrice(unitPrice)} × {item.quantity}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(origPrice * item.quantity)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────
export default function CheckoutPage() {
  const router = useRouter();
  const user = useUserStore((s) => s.user);
  const authChecked = useUserStore((s) => s.authChecked);

  const items = useCartStore((s) => s.items);
  const totalAmount = useCartStore((s) => s.totalAmount);
  const loading = useCartStore((s) => s.loading);
  const fetchCart = useCartStore((s) => s.fetchCart);

  const addresses = useAddressStore((s) => s.addresses);
  const fetchAddresses = useAddressStore((s) => s.fetchAddresses);
  const addressLoading = useAddressStore((s) => s.loading);
  const addAddress = useAddressStore((s) => s.addAddress);
  const updateAddress = useAddressStore((s) => s.updateAddress);

  const createOrder = useOrderStore((s) => s.createOrder);
  const createRazorpayOrder = useOrderStore((s) => s.createRazorpayOrder);
  const verifyRazorpayPayment = useOrderStore((s) => s.verifyRazorpayPayment);
  const clearCart = useCartStore((s) => s.clearCart);
  const orderLoading = useOrderStore((s) => s.actionLoading);
  const [razorpayLoading, setRazorpayLoading] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [pointsToRedeem, setPointsToRedeem] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("online"); // online or cod
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const config = useRewardStore((s) => s.config);

  const redirectTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (authChecked && !user) {
      const search =
        typeof window !== "undefined" ? window.location.search || "" : "";
      router.push(
        `/login?redirect=${encodeURIComponent(`/checkout${search}`)}`,
      );
      return;
    }
    if (user) {
      fetchCart();
      fetchAddresses();
    }
  }, [authChecked, user]);

  // Get coupon from URL params (if passed from cart page)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const coupon = params.get("coupon");
      const discount = params.get("discount");

      if (coupon && discount) {
        setAppliedCoupon({
          code: coupon,
          discountAmount: parseFloat(discount),
        });
      }
    }
  }, []);

  // Auto-select default address
  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      const defaultAddr = addresses.find((a) => a.isDefault);
      setSelectedAddress(defaultAddr || addresses[0]);
    }
  }, [addresses]);

  // Check if cart is empty
  useEffect(() => {
    if (authChecked && user && !loading && items.length === 0) {
      router.push("/cart");
    }
  }, [authChecked, user, loading, items]);

  // Pricing calculations
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const originalTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.product?.originalPrice || 0) * item.quantity,
        0,
      ),
    [items],
  );

  const productSavings = originalTotal - subtotal;
  const couponDiscount = appliedCoupon?.discountAmount || 0;
  const rewardDiscount = pointsToRedeem * (config?.point_value || 1);
  const subtotalAfterDiscount = Math.max(0, subtotal - couponDiscount - rewardDiscount);

  // Catalog prices are charged as-is (backend/Easebuzz). Do not add GST here
  // or the UI total will disagree with the amount actually charged.
  const shippingCharges = 0; // Free shipping
  const finalTotal = subtotalAfterDiscount + shippingCharges;

  const handleApplyCoupon = async (codeOverride) => {
    const code = String(codeOverride || couponInput).trim().toUpperCase();
    if (!code) {
      toast.error("Please enter a coupon code");
      return;
    }
    try {
      setApplyingCoupon(true);
      const res = await api.post("/coupons/validate", {
        code,
        cartTotal: subtotal,
      });
      if (res.data?.success) {
        setAppliedCoupon({
          code,
          discountAmount: res.data.discountAmount || 0,
        });
        setCouponInput("");
        toast.success(`Coupon ${code} applied! Saved ₹${res.data.discountAmount}`);
      } else {
        toast.error(res.data?.message || "Invalid coupon code");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Invalid coupon code");
    } finally {
      setApplyingCoupon(false);
    }
  };

  // Check stock
  const hasOutOfStock = items.some((i) => {
    if (!i.product || typeof i.product === "string") return false;
    const colorVariant = i.product?.colors?.[i.colorIndex];
    if (colorVariant) return colorVariant.stock <= 0;
    return i.product?.totalStock !== undefined ? i.product.totalStock <= 0 : false;
  });

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }
    if (!agreeTerms) {
      toast.error("Please agree to the Terms & Conditions");
      return;
    }
    if (hasOutOfStock) {
      toast.error("Remove out-of-stock items before placing the order");
      return;
    }

    try {
      setRazorpayLoading(true);

      // 1. Ensure Razorpay checkout script is loaded
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        toast.error(
          "Unable to load Razorpay payment gateway. Please check your connection."
        );
        setRazorpayLoading(false);
        return;
      }

      // 2. Prepare shipping address & order payload
      const shippingAddress = {
        fullName: selectedAddress.fullName,
        companyName: selectedAddress.companyName,
        streetAddress: selectedAddress.streetAddress,
        landmark: selectedAddress.landmark,
        city: selectedAddress.city,
        state: selectedAddress.state,
        pincode: selectedAddress.pincode,
        phone: selectedAddress.phone,
        email: selectedAddress.email || user?.email || "",
      };

      // Amount in paise (minimum 100 paise = ₹1.00)
      const amountInPaise = Math.max(100, Math.round(finalTotal * 100));

      // 3. Call backend POST /api/create-order
      const result = await createRazorpayOrder({
        amount: amountInPaise,
        currency: "INR",
        shippingAddress,
        couponCode: appliedCoupon?.code || undefined,
        pointsToRedeem: pointsToRedeem > 0 ? pointsToRedeem : undefined,
        notes: {
          customerName: selectedAddress.fullName,
          customerPhone: selectedAddress.phone,
          customerEmail: selectedAddress.email || user?.email || "",
        },
      });

      if (!result || !result.order_id) {
        setRazorpayLoading(false);
        return;
      }

      const keyId =
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || result.key_id;
      if (!keyId) {
        toast.error("Razorpay Key ID is not configured.");
        setRazorpayLoading(false);
        return;
      }

      // 4. Configure Razorpay Standard Checkout options
      const options = {
        key: keyId,
        amount: result.amount,
        currency: result.currency,
        name: "Green Fibre",
        description: "Eco-Friendly Rice Husk Bio-Composite Products",
        image: "/greenfiber-logo.png",
        order_id: result.order_id,
        prefill: {
          name: selectedAddress.fullName,
          email: selectedAddress.email || user?.email || "",
          contact: selectedAddress.phone || "",
        },
        theme: {
          color: "#16a34a",
        },
        modal: {
          confirm_close: true,
          ondismiss: function () {
            setRazorpayLoading(false);
            toast("Payment modal closed by user.", { icon: "ℹ️" });
          },
        },
        handler: async function (response) {
          let keepLoadingDisabled = false;
          try {
            toast.loading("Verifying payment...", { id: "razorpay-verify" });

            // 5. Send razorpay_payment_id, razorpay_order_id, razorpay_signature to backend verify endpoint
            const verifyRes = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: result.orderId,
            });

            toast.dismiss("razorpay-verify");

            // 1. PENDING (HTTP 202 / pending === true)
            if (verifyRes?.outcome === "PENDING" || verifyRes?.pending) {
              keepLoadingDisabled = true; // Keep Pay button disabled
              toast(
                "Payment received. We're confirming it; this can take a minute.",
                {
                  icon: "ℹ️",
                  duration: 6000,
                }
              );
              // Invalidate orders cache so /orders refetches fresh list on arrival
              useOrderStore.getState().resetOrders();
              router.push("/orders");
              return;
            }

            // 2. SUCCESS (HTTP 200)
            if (verifyRes?.outcome === "SUCCESS" || verifyRes?.success) {
              toast.success("Payment verified successfully!");
              await clearCart();
              const targetOrderId =
                verifyRes.orderId ||
                result.orderId ||
                response.razorpay_order_id;
              router.push(`/orders/success?order=${targetOrderId}`);
              return;
            }

            // 3. UNKNOWN OUTCOME (Network error, timeout, HTTP 5xx, 408, 429, 404, 401/403)
            if (
              verifyRes?.outcome === "UNKNOWN_OUTCOME" ||
              verifyRes?.unknownOutcome
            ) {
              keepLoadingDisabled = true; // Do NOT re-enable Pay
              toast.error(
                "If money was deducted, do not pay again. Check My Orders or contact support.",
                { duration: 8000 }
              );
              useOrderStore.getState().resetOrders();
              if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
              redirectTimeoutRef.current = setTimeout(() => {
                router.push("/orders");
              }, 4000);
              return;
            }

            // 4. CLIENT / JS ERROR inside store
            if (
              verifyRes?.outcome === "CLIENT_ERROR" ||
              verifyRes?.clientError
            ) {
              console.error(
                "Client error during payment verification:",
                verifyRes.error
              );
              keepLoadingDisabled = true;
              toast.error(
                "Something went wrong confirming your payment. Check My Orders before paying again.",
                { duration: 8000 }
              );
              useOrderStore.getState().resetOrders();
              if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
              redirectTimeoutRef.current = setTimeout(() => {
                router.push("/orders");
              }, 4000);
              return;
            }

            // 5. HARD FAILURE (HTTP 400)
            const isValidationOrMismatch =
              verifyRes?.outcome === "VALIDATION_FAILED" ||
              verifyRes?.isValidationMismatch ||
              verifyRes?.code === "PAYMENT_VALIDATION_FAILED" ||
              verifyRes?.code === "AMOUNT_MISMATCH" ||
              (verifyRes?.message &&
                (verifyRes.message.includes("Payment validation failed") ||
                  verifyRes.message.includes("mismatch")));

            if (isValidationOrMismatch) {
              keepLoadingDisabled = true; // Do NOT re-enable Pay
              const payId = response.razorpay_payment_id || "";
              toast.error(
                `We couldn't match your payment to this order. If money was deducted, do not pay again. Contact support with payment ID ${payId}.`,
                { duration: 8000 }
              );
              useOrderStore.getState().resetOrders();
              if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
              redirectTimeoutRef.current = setTimeout(() => {
                router.push("/orders");
              }, 4000);
              return;
            }

            // Invalid payment signature (or other 400 error):
            // Keep today's behavior: toast, redirect to /orders/failed, re-enable Pay
            toast.error(
              verifyRes?.message || "Payment signature verification failed"
            );
            router.push(`/orders/failed?reason=signature_mismatch`);
          } catch (err) {
            toast.dismiss("razorpay-verify");
            console.error("Payment handler exception:", err);

            const isAxios = Boolean(err?.isAxiosError || err?.request);
            if (isAxios) {
              // Network / Axios error thrown directly in handler
              keepLoadingDisabled = true;
              toast.error(
                "If money was deducted, do not pay again. Check My Orders or contact support.",
                { duration: 8000 }
              );
              useOrderStore.getState().resetOrders();
              if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
              redirectTimeoutRef.current = setTimeout(() => {
                router.push("/orders");
              }, 4000);
            } else {
              // Plain JS error in our handler after Razorpay reported success
              keepLoadingDisabled = true;
              toast.error(
                "Something went wrong confirming your payment. Check My Orders before paying again.",
                { duration: 8000 }
              );
              useOrderStore.getState().resetOrders();
              if (redirectTimeoutRef.current) clearTimeout(redirectTimeoutRef.current);
              redirectTimeoutRef.current = setTimeout(() => {
                router.push("/orders");
              }, 4000);
            }
          } finally {
            if (!keepLoadingDisabled) {
              setRazorpayLoading(false);
            }
          }
        },
      };

      const rzp = new window.Razorpay(options);

      // Handle payment.failed event
      rzp.on("payment.failed", function (failResponse) {
        setRazorpayLoading(false);
        const errorMsg =
          failResponse.error?.description ||
          "Payment failed. Please try again.";
        toast.error(errorMsg);
      });

      rzp.open();
    } catch (err) {
      console.error("handlePlaceOrder Razorpay error:", err);
      toast.error("Failed to initiate payment. Please try again.");
      setRazorpayLoading(false);
    }
  };


  const handleSaveAddress = async (addressData) => {
    let success;
    if (editingAddress) {
      success = await updateAddress(editingAddress._id, addressData);
    } else {
      success = await addAddress(addressData);
    }

    if (success) {
      setShowAddressModal(false);
      setEditingAddress(null);
      await fetchAddresses();
    }
  };

  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setShowAddressModal(true);
  };

  const handleAddNewAddress = () => {
    setEditingAddress(null);
    setShowAddressModal(true);
  };

  if (!authChecked || loading || addressLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-green-600" />
          <p className="mt-3 text-sm text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-linear-to-br from-green-600 to-green-700">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="pointer-events-none absolute -right-10 -top-10 select-none opacity-[0.07]">
          <Leaf className="h-64 w-64 text-white" />
        </div>

        <div className="relative mx-auto max-w-7xl px-3.5 pb-6 pt-4 sm:pb-10 sm:pt-6 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6 flex items-center gap-2 text-xs sm:text-sm font-medium text-white/60">
            <Link href="/" className="hover:text-white/90 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <Link
              href="/cart"
              className="hover:text-white/90 transition-colors"
            >
              Cart
            </Link>
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="text-white/90">Checkout</span>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              Secure Checkout
            </p>
            <h1
              className="mt-1 sm:mt-2 text-2xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight"
              style={{
                fontFamily:
                  "var(--font-cormorant, 'Cormorant Garamond', serif)",
              }}
            >
              Complete Your Order
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3.5 pb-16 pt-5 sm:pb-24 sm:pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          {/* ── Left — Shipping & Payment ── */}
          <div className="space-y-6">
            {/* Shipping Address */}
            <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-2xs sm:shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <MapPin className="h-5 w-5 text-green-600" />
                  Shipping Address
                </h2>
                <button
                  onClick={handleAddNewAddress}
                  className="flex items-center gap-1 text-sm font-semibold text-green-600 transition-opacity hover:opacity-70"
                >
                  <Plus className="h-4 w-4" />
                  Add New
                </button>
              </div>

              {addresses.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 text-center">
                  <MapPin className="mx-auto h-10 w-10 text-gray-300" />
                  <p className="mt-3 text-sm font-medium text-gray-600">
                    No addresses found
                  </p>
                  <button
                    onClick={handleAddNewAddress}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-green-700"
                  >
                    <Plus className="h-4 w-4" />
                    Add Address
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <AddressCard
                      key={addr._id}
                      address={addr}
                      selected={selectedAddress?._id === addr._id}
                      onSelect={() => setSelectedAddress(addr)}
                      onEdit={() => handleEditAddress(addr)}
                    />
                  ))}
                </div>
              )}

              {!selectedAddress && addresses.length > 0 && (
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Please select a shipping address
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-2xs sm:shadow-sm">
              <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold text-gray-900">
                <CreditCard className="h-5 w-5 text-green-600" />
                Payment Method
              </h2>

              <div className="space-y-3">
                {/* Online Payment */}
                <div
                  onClick={() => setPaymentMethod("online")}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${
                    paymentMethod === "online"
                      ? "border-green-600 bg-green-50"
                      : "border-gray-200 bg-white hover:border-green-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          paymentMethod === "online"
                            ? "border-green-600 bg-green-600"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        {paymentMethod === "online" && (
                          <Check className="h-3 w-3 text-white" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          Pay Online (Recommended)
                        </p>
                        <p className="text-xs text-gray-500">
                          Credit/Debit Card, UPI, Net Banking
                        </p>
                      </div>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-green-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Rewards Redemption & First Order Benefits */}
            <RedeemToggle
              cartTotal={subtotal}
              originalTotal={originalTotal}
              productSavings={productSavings}
              pointsToRedeem={pointsToRedeem}
              onPointsChange={setPointsToRedeem}
              appliedCoupon={appliedCoupon}
              onApplyFirstOrderCoupon={(code) => handleApplyCoupon(code)}
            />

            {/* Terms (desktop: left column; mobile: placed inside Price Details above pay button) */}
            <div className="hidden lg:block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-2 focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">
                  I agree to the{" "}
                  <Link
                    href="/terms-and-conditions"
                    className="font-semibold text-green-600 hover:underline"
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-green-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>
          </div>

          {/* ── Right — Order Summary ── */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-4">
              {/* Order Items */}
              <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs sm:shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Order Summary ({items.length} items)
                </p>
                <div className="space-y-4">
                  {items.map((item) => (
                    <CartSummaryItem
                      key={`${item.product?._id || item._id}-${item.colorIndex}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>

              {/* Coupon Form */}
              <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs sm:shadow-sm">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Have a Coupon?
                </p>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-800">
                        {appliedCoupon.code} applied
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-700">
                        −₹{Math.round(couponDiscount).toLocaleString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAppliedCoupon(null)}
                        className="rounded-md p-1 text-emerald-700 hover:bg-emerald-100 transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleApplyCoupon();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-base sm:text-xs font-mono font-medium uppercase outline-none focus:border-emerald-600"
                    />
                    <button
                      type="submit"
                      disabled={applyingCoupon || !couponInput.trim()}
                      className="rounded-xl bg-gray-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
                    >
                      {applyingCoupon ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Apply"}
                    </button>
                  </form>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="rounded-xl sm:rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs sm:shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Price Details
                </p>

                <CheckoutBreakdown
                  originalTotal={originalTotal}
                  subtotal={subtotal}
                  productSavings={productSavings}
                  couponDiscount={couponDiscount}
                  rewardDiscount={rewardDiscount}
                  finalTotal={finalTotal}
                  appliedCoupon={appliedCoupon}
                  pointsRedeemed={pointsToRedeem}
                />

                <div className="mt-4 border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">
                      Total Amount
                    </span>
                    <div className="text-right">
                      <span
                        className="text-2xl font-bold text-emerald-600"
                        style={{
                          fontFamily:
                            "var(--font-cormorant, 'Cormorant Garamond', serif)",
                        }}
                      >
                        {formatPrice(finalTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mobile Terms Checkbox (matches mockup layout directly above Pay button) */}
                <div className="mt-4 pt-3.5 border-t border-gray-100 block lg:hidden">
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-green-600 focus:ring-2 focus:ring-green-500"
                    />
                    <span className="text-xs text-gray-700 leading-snug">
                      I agree to the{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="font-semibold text-green-600 hover:underline"
                      >
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-green-600 hover:underline"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                </div>

                {/* Place Order Button */}
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handlePlaceOrder}
                  disabled={
                    !selectedAddress ||
                    !agreeTerms ||
                    hasOutOfStock ||
                    orderLoading ||
                    razorpayLoading
                  }
                  className="mt-4 sm:mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-green-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {orderLoading || razorpayLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      Pay with Razorpay ({formatPrice(finalTotal)})
                    </>
                  )}
                </motion.button>

                {!agreeTerms && (
                  <p className="mt-2 text-center text-xs text-red-500">
                    Please agree to terms & conditions
                  </p>
                )}
                {hasOutOfStock && (
                  <p className="mt-2 text-center text-xs text-red-500">
                    Remove out-of-stock items from cart
                  </p>
                )}
              </div>

              {/* Trust badges */}
              <div className="space-y-2">
                {[
                  { icon: ShieldCheck, text: "100% Secure Payment" },
                  { icon: Truck, text: "Free Shipping on All Orders" },
                  { icon: RefreshCw, text: "7-Day Replacement for Eligible Issues" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-green-600" />
                    <span className="text-xs font-medium text-gray-600">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Replacement policy notice */}
              <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-3 text-left">
                <p className="text-xs font-bold text-emerald-950 mb-0.5">
                  7-Day Replacement for Eligible Issues
                </p>
                <p className="text-[11px] text-gray-600 leading-relaxed">
                  Damaged, defective or incorrect item? Contact us within 7 days of delivery. No change-of-mind returns or exchanges. Statutory rights remain unaffected.{" "}
                  <Link
                    href="/replacement-policy"
                    target="_blank"
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    Read Policy
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Address Modal */}
      <AddressModal
        isOpen={showAddressModal}
        onClose={() => {
          setShowAddressModal(false);
          setEditingAddress(null);
        }}
        onSave={handleSaveAddress}
        editAddress={editingAddress}
      />
    </div>
  );
}
