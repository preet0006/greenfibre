"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import useUserStore from "@/store/useUserStore";
import usePageSettingsStore from "@/store/usePageSettingsStore";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  KeyRound,
  Building2,
} from "lucide-react";

// ── Animations ────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// ── Field ─────────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>

      {children}

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Input ─────────────────────────────────────────────────────
function Input({ icon: Icon, right, error, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border bg-white px-4 py-3 transition-all duration-200 ${
        error
          ? "border-red-300 ring-2 ring-red-100"
          : focused
            ? "border-green-600 ring-2 ring-green-100"
            : "border-gray-200 hover:border-gray-300"
      }`}
    >
      {Icon && (
        <Icon
          className={`h-5 w-5 transition-colors ${
            focused ? "text-green-600" : "text-gray-400"
          }`}
        />
      )}

      <input
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
        {...props}
      />

      {right}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────
export default function UnifiedAuthClient() {
  const router = useRouter();
  const {
    login,
    requestLoginOtp,
    verifyLoginOtp,
    loginWithGoogle,
    loading,
  } = useUserStore();

  const [mode, setMode] = useState("otp"); // "otp" | "password"
  const [otpStep, setOtpStep] = useState("email"); // "email" | "code"
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [errors, setErrors] = useState({});
  const [redirectPath, setRedirectPath] = useState("/");
  const googleBtnRef = useRef(null);
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
  const whatsappNumber = usePageSettingsStore((s) => s.settings.whatsappNumber);
  const b2bWhatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
        "Hi Green Fibre, I am interested in B2B / wholesale buying."
      )}`
    : "/b2b/register";

  useEffect(() => {
    if (typeof window !== "undefined") {
      const r = new URLSearchParams(window.location.search).get("redirect");
      if (r && r.startsWith("/")) {
        setRedirectPath(r);
      }
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  useEffect(() => {
    if (!googleClientId || !googleBtnRef.current || mode !== "otp") return;

    const initGoogle = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          setErrors({});
          if (!response?.credential) {
            setErrors({ form: "Google sign-in did not return a credential." });
            return;
          }
          const res = await loginWithGoogle(
            response.credential,
            router,
            redirectPath
          );
          if (!res.success) {
            setErrors({ form: res.message || "Google sign-in failed." });
          }
        },
      });
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        width: 380,
      });
    };

    if (window.google?.accounts?.id) {
      initGoogle();
      return;
    }

    const existing = document.querySelector(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existing) {
      existing.addEventListener("load", initGoogle);
      return () => existing.removeEventListener("load", initGoogle);
    }

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    document.head.appendChild(script);
  }, [googleClientId, loginWithGoogle, mode, redirectPath, router]);

  const handleRequestOtp = async (e) => {
    if (e) e.preventDefault();
    setErrors({});
    const trimmed = email.trim();
    if (!trimmed) {
      setErrors({ email: "Email is required" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrors({ email: "Enter a valid email" });
      return;
    }

    const res = await requestLoginOtp(trimmed);
    if (res.success) {
      setOtpStep("code");
      setCooldown(res.cooldownSeconds || 20);
    } else {
      setErrors({ form: res.message || "Could not send OTP." });
      if (res.retryAfterSeconds && res.retryAfterSeconds <= 60) {
        setCooldown(res.retryAfterSeconds);
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrors({});
    const code = otp.trim();
    if (!code || code.length < 4) {
      setErrors({ otp: "Enter the 6-digit OTP sent to your email" });
      return;
    }
    const res = await verifyLoginOtp(
      { email: email.trim(), otp: code },
      router,
      redirectPath
    );
    if (!res.success) {
      setErrors({ form: res.message || "Invalid or expired OTP." });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email";
    }
    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 6) {
      errs.password = "Minimum 6 characters";
    }
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    const result = await login({ email: email.trim(), password, rememberMe: true }, router);
    if (!result?.success) {
      setErrors({
        form: result?.message || "Invalid email or password.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ── Left Panel (Original Green Fibre Design) ── */}
        <div className="relative hidden overflow-hidden bg-linear-to-br from-green-50 to-green-100 lg:flex">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

          <div className="relative z-10 flex flex-1 flex-col gap-10 p-12 lg:p-16">
            {/* Logo */}
            <Link href="/" className="w-fit">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
                <Image
                  src="/greenfiber-logo.png"
                  alt="Green Fibre"
                  width={160}
                  height={60}
                  className="object-contain"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            </Link>

            {/* Content */}
            <div className="max-w-lg">
              <h1
                className="text-5xl font-semibold leading-tight text-gray-900 mb-6"
                style={{
                  fontFamily:
                    "var(--font-cormorant, 'Cormorant Garamond', serif)",
                }}
              >
                Welcome to
                <br />
                Green Fibre
              </h1>

              <p className="text-lg leading-relaxed text-gray-600">
                Your destination for eco-friendly products and sustainable
                living. Discover mindful homeware crafted for everyday use.
              </p>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <p
                    className="text-3xl font-semibold text-green-600"
                    style={{
                      fontFamily:
                        "var(--font-cormorant, 'Cormorant Garamond', serif)",
                    }}
                  >
                    7
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Collections</p>
                </div>
                <div>
                  <p
                    className="text-3xl font-semibold text-green-600"
                    style={{
                      fontFamily:
                        "var(--font-cormorant, 'Cormorant Garamond', serif)",
                    }}
                  >
                    20+
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Eco Products</p>
                </div>
                <div>
                  <p
                    className="text-3xl font-semibold text-green-600"
                    style={{
                      fontFamily:
                        "var(--font-cormorant, 'Cormorant Garamond', serif)",
                    }}
                  >
                    100%
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Conscious Craft</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Panel ─────────────────────────── */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="w-full max-w-md"
          >
            {/* Mobile Logo */}
            <motion.div
              variants={fadeUp}
              className="mb-10 flex justify-center lg:hidden"
            >
              <Image
                src="/greenfiber-logo.png"
                alt="Green Fibre"
                width={140}
                height={52}
                className="object-contain"
                style={{ width: "auto", height: "auto" }}
              />
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp} className="mb-8">
              <h2
                className="text-3xl font-semibold text-gray-900 mb-2"
                style={{
                  fontFamily:
                    "var(--font-cormorant, 'Cormorant Garamond', serif)",
                }}
              >
                Sign In
              </h2>
              <p className="text-sm text-gray-600">
                {mode === "otp"
                  ? "Continue with Google or your email — works for new and existing accounts."
                  : "Welcome back! Sign in to your account to continue."}
              </p>
            </motion.div>

            {/* Form-level error */}
            <AnimatePresence>
              {errors.form && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {errors.form}
                </motion.div>
              )}
            </AnimatePresence>

            {mode === "otp" ? (
              <motion.div variants={fadeUp} className="space-y-5">
                {/* Google Sign-In */}
                {googleClientId ? (
                  <div className="flex justify-center">
                    <div ref={googleBtnRef} />
                  </div>
                ) : (
                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center text-xs text-gray-500">
                    Continue with Google (set{" "}
                    <code>NEXT_PUBLIC_GOOGLE_CLIENT_ID</code> to enable)
                  </div>
                )}

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-white px-4 text-gray-500">
                      or continue with email
                    </span>
                  </div>
                </div>

                {otpStep === "email" ? (
                  <form onSubmit={handleRequestOtp} className="space-y-5">
                    <Field label="Email Address" error={errors.email}>
                      <Input
                        icon={Mail}
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((er) => ({ ...er, email: "", form: "" }));
                        }}
                        error={errors.email}
                        autoComplete="email"
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-all disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Sending OTP...
                        </>
                      ) : (
                        <>
                          Continue with Email
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-900">
                      <span>
                        OTP sent to <strong>{email.trim()}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpStep("email");
                          setOtp("");
                          setErrors({});
                        }}
                        className="inline-flex items-center gap-1 font-medium text-green-700 hover:underline"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Change
                      </button>
                    </div>

                    <Field label="6-Digit OTP" error={errors.otp}>
                      <Input
                        icon={KeyRound}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="Enter 6-digit code"
                        value={otp}
                        onChange={(e) => {
                          setOtp(e.target.value.replace(/\D/g, ""));
                          setErrors((er) => ({ ...er, otp: "", form: "" }));
                        }}
                        error={errors.otp}
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-all disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Verify &amp; Sign In
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={cooldown > 0 || loading}
                        onClick={() => handleRequestOtp()}
                        className="text-sm font-medium text-green-600 hover:text-green-700 disabled:text-gray-400"
                      >
                        {cooldown > 0
                          ? `Resend OTP in ${cooldown}s`
                          : "Resend OTP"}
                      </button>
                    </div>
                  </form>
                )}

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setMode("password");
                    }}
                    className="text-xs font-medium text-gray-500 hover:text-green-600 transition-colors underline underline-offset-4"
                  >
                    Use password instead
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                variants={fadeUp}
                onSubmit={handlePasswordSubmit}
                className="space-y-5"
              >
                <Field label="Email Address" error={errors.email}>
                  <Input
                    icon={Mail}
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((er) => ({ ...er, email: "", form: "" }));
                    }}
                    error={errors.email}
                    autoComplete="email"
                  />
                </Field>

                <Field label="Password" error={errors.password}>
                  <Input
                    icon={Lock}
                    type={showPw ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((er) => ({ ...er, password: "", form: "" }));
                    }}
                    error={errors.password}
                    autoComplete="current-password"
                    right={
                      <button
                        type="button"
                        onClick={() => setShowPw(!showPw)}
                        className="text-gray-400 transition-colors hover:text-green-600"
                      >
                        {showPw ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    }
                  />
                </Field>

                <div className="flex justify-end">
                  <Link
                    href="/forgot-password"
                    className="text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-all disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setMode("otp");
                    }}
                    className="text-xs font-medium text-green-600 hover:text-green-700 transition-colors underline underline-offset-4"
                  >
                    Use Google or Email OTP instead
                  </button>
                </div>
              </motion.form>
            )}

            {/* B2B Wholesale WhatsApp Link */}
            <motion.div
              variants={fadeUp}
              className="mt-8 border-t border-gray-200 pt-5 text-center text-xs text-gray-500"
            >
              <span>Business or wholesale buyer? </span>
              <a
                href={b2bWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-green-600 hover:text-green-700 hover:underline"
              >
                <Building2 className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Mobile Stats */}
            <motion.div
              variants={fadeUp}
              className="mt-12 grid grid-cols-3 gap-4 lg:hidden"
            >
              <div className="text-center">
                <p
                  className="text-2xl font-semibold text-green-600"
                  style={{
                    fontFamily:
                      "var(--font-cormorant, 'Cormorant Garamond', serif)",
                  }}
                >
                  7
                </p>
                <p className="text-xs text-gray-600 mt-1">Collections</p>
              </div>
              <div className="text-center">
                <p
                  className="text-2xl font-semibold text-green-600"
                  style={{
                    fontFamily:
                      "var(--font-cormorant, 'Cormorant Garamond', serif)",
                  }}
                >
                  20+
                </p>
                <p className="text-xs text-gray-600 mt-1">Products</p>
              </div>
              <div className="text-center">
                <p
                  className="text-2xl font-semibold text-green-600"
                  style={{
                    fontFamily:
                      "var(--font-cormorant, 'Cormorant Garamond', serif)",
                  }}
                >
                  100%
                </p>
                <p className="text-xs text-gray-600 mt-1">Conscious Craft</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
