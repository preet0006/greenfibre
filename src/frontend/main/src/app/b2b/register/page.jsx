"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import toast from "react-hot-toast";
import { Building2, Loader2, ArrowLeft } from "lucide-react";

const BUSINESS_TYPES = [
  "Corporate Gifting & HR",
  "Hotel & Hospitality",
  "Cafes & Restaurants",
  "Retail Distributor / Reseller",
  "Eco Living Brand",
  "Other Enterprise",
];

export default function B2BRegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    businessType: BUSINESS_TYPES[0],
    gstin: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/users/register", {
        ...form,
        accountType: "B2B",
      });
      toast.success(
        res.data?.message ||
          "B2B application submitted. Awaiting verification."
      );
      router.push("/login");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Could not register B2B account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 hover:underline mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to sign in
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              B2B &amp; Wholesale Registration
            </h1>
            <p className="text-xs text-gray-500">
              Apply for wholesale pricing and GST invoicing.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Contact Full Name *"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />
          <input
            type="text"
            required
            placeholder="Company / Organization Name *"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />
          <input
            type="email"
            required
            placeholder="Work Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />
          <select
            value={form.businessType}
            onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700 bg-white"
          >
            {BUSINESS_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="GSTIN (Optional)"
            value={form.gstin}
            onChange={(e) =>
              setForm({ ...form, gstin: e.target.value.toUpperCase() })
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="Password (min 6 characters) *"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15352D] px-5 py-3.5 text-sm font-medium text-white hover:bg-[#1e4a3f] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Submit B2B Application"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
