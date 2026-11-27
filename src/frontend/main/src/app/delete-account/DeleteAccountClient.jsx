"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, Smartphone, Globe, ShieldCheck, Mail, AlertTriangle, CheckCircle } from "lucide-react";

export default function DeleteAccountPage() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.greenfibre.org/api";
      const res = await fetch(`${backendUrl}/auth/account-deletion-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), reason: reason.trim() }),
      });

      const data = await res.json();
      if (res.ok && (data.success || data.status === "success")) {
        setSubmitted(true);
      } else {
        // Fallback endpoint if route is under /users
        const fallbackRes = await fetch(`${backendUrl}/users/account-deletion-request`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), reason: reason.trim() }),
        });
        if (fallbackRes.ok) {
          setSubmitted(true);
        } else {
          setErrorMsg(data.message || "Failed to submit request. Please email support@greenfibre.org directly.");
        }
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again or email support@greenfibre.org directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-green-50 to-white border-b border-gray-100">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-50 text-red-600 mb-6"
          >
            <Trash2 className="w-8 h-8" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl mb-4 font-serif"
          >
            Account & Data Deletion
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Green Fibre is committed to your privacy and personal data rights. You can delete your account and associated data either through our mobile application or using the web request form below.
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Method 1: In-App Deletion */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-gray-50/50 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">In-App Deletion (Instant)</h2>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                If you have the Green Fibre mobile application installed on your Android or iOS device:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 font-medium">
                <li>Open the <span className="text-green-700">Green Fibre</span> app</li>
                <li>Go to the <span className="font-semibold">Profile / Account</span> tab</li>
                <li>Scroll to the bottom and tap <span className="text-red-600 font-semibold">Delete Account</span></li>
                <li>Confirm deletion in the prompt</li>
              </ol>
            </div>
            <p className="text-xs text-gray-500 mt-6 border-t border-gray-200 pt-3">
              Your session will terminate immediately and your personal profile, addresses, cart, and wishlist will be purged.
            </p>
          </div>

          {/* Method 2: Web Deletion Request Form */}
          <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Web Deletion Request</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              If you no longer have access to the app, submit your account email below to request complete data deletion:
            </p>

            {submitted ? (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800">
                <div className="flex items-center gap-2 mb-2 font-semibold">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  Deletion Request Received
                </div>
                <p className="text-sm">
                  We have received your request for <strong>{email}</strong>. Your personal data and account will be deleted within 30 days. Confirmation will be sent to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Account Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. yourname@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Reason for Deletion (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Help us improve (e.g. no longer needed)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-50"
                >
                  {submitting ? "Submitting Request..." : "Submit Deletion Request"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Data Retention & Privacy Policy Card */}
        <div className="border border-gray-100 rounded-2xl p-6 bg-green-50/40">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-xl bg-green-100 text-green-700 flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-sm text-gray-700 space-y-2">
              <h3 className="font-semibold text-gray-900 text-base">What happens to your data?</h3>
              <p>
                <strong>Timeline:</strong> Account deletion requests are completed within <strong>30 days</strong> of receipt.
              </p>
              <p>
                <strong>Deleted Data:</strong> We permanently purge your profile information (name, email, phone number, password hash), saved delivery addresses, wishlist items, active shopping cart, and auth tokens.
              </p>
              <p>
                <strong>Retained Records:</strong> In accordance with statutory Indian taxation, accounting, and anti-fraud regulations, past sales invoices and order financial totals are retained with customer contact details anonymized.
              </p>
              <p className="pt-2">
                Need assistance? Reach our Data Protection team at{" "}
                <a href="mailto:support@greenfibre.org" className="text-green-700 font-medium underline inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 inline" /> support@greenfibre.org
                </a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

