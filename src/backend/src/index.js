// GreenFibre backend server - Razorpay live active
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./db/connectDB.js";

import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import contactRoutes from "./routes/contact.route.js";
import blogRoutes from "./routes/blog.route.js";
import galleryRoutes from "./routes/gallery.route.js";
import addressRoutes from "./routes/address.route.js";
import productRoutes from "./routes/product.route.js";
import wishlistRoutes from "./routes/wishlist.route.js";
import bannerRoutes from "./routes/banner.route.js";
import couponRoutes from "./routes/coupon.route.js";
import reviewRoutes from "./routes/review.route.js";
import cartRoutes from "./routes/cart.route.js";
import orderRoutes from "./routes/order.route.js";
import pageSettingsRoutes from "./routes/pageSettings.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import categoryRoutes from "./routes/category.route.js";
import razorpayRoutes from "./routes/razorpay.route.js";
import shiprocketRoutes from "./routes/shiprocket.route.js";
import mobileRoutes from "./routes/mobile.route.js";
import b2bRoutes from "./routes/b2b.route.js";
import rewardsRoutes from "./routes/rewards.route.js";
import { handleShiprocketWebhook } from "./controllers/shiprocket.controller.js";
import { validateStartupModes } from "./utils/envValidation.js";

dotenv.config({
    path: "./.env",
});

// Enforce environment mode safety (logs modes without secrets; refuses mixed environments)
validateStartupModes();

const app = express();
const port = process.env.PORT || 5500;
const host = process.env.HOST || "0.0.0.0";

app.set("trust proxy", 1);

app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        contentSecurityPolicy: false,
    })
);

const allowedOrigins = [
    process.env.CLIENT_ORIGIN,
    process.env.ADMIN_ORIGIN,
    process.env.FRONTEND_URL,
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://greenfibre.org",
    "https://www.greenfibre.org",
    "https://admin.greenfibre.org",
    "https://testpay.easebuzz.in",
    "https://pay.easebuzz.in",
    "https://easebuzz.in",
    "null",
].filter(Boolean);

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests with no origin (mobile apps, curl, server-to-server)
            // or origin: "null" (sent by browsers on cross-origin form POST redirects from payment gateways)
            if (!origin || origin === "null" || origin === "undefined") {
                return callback(null, true);
            }

            const isAllowed =
                allowedOrigins.includes(origin) ||
                /^https?:\/\/([a-zA-Z0-9-]+\.)*easebuzz\.in$/.test(origin) ||
                /^https?:\/\/([a-zA-Z0-9-]+\.)*greenfibre\.org$/.test(origin) ||
                /^http:\/\/(localhost|127\.0\.0\.1):[0-9]+$/.test(origin);

            if (isAllowed) {
                callback(null, true);
            } else {
                console.log("CORS blocked origin:", origin);
                callback(new Error(`CORS not allowed for origin: ${origin}`));
            }
        },
        credentials: true,
        exposedHeaders: ["set-cookie", "Set-Cookie"],
    })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ limit: "2mb", extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 40,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again later." },
});

const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many contact submissions. Please try again later.",
    },
});

const paymentVerifyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Too many payment verification attempts." },
});

app.use("/api/users/login", authLimiter);
app.use("/api/users/register", authLimiter);
app.use("/api/users/verify-otp", authLimiter);
app.use("/api/users/resend-otp", authLimiter);
app.use("/api/users/otp/request", authLimiter);
app.use("/api/users/otp/verify", authLimiter);
app.use("/api/users/google", authLimiter);
app.use("/api/auth/otp/request", authLimiter);
app.use("/api/auth/otp/verify", authLimiter);
app.use("/api/auth/google", authLimiter);
app.use("/api/users/forgot-password", authLimiter);
app.use("/api/users/reset-password", authLimiter);
app.use("/api/b2b/login", authLimiter);
app.use("/api/b2b/register", authLimiter);
app.use("/api/admin/login", authLimiter);
app.use("/api/admin/forgot-password", authLimiter);
app.use("/api/admin/reset-password", authLimiter);
app.use("/api/contact", contactLimiter);
app.use("/api/order/verify", paymentVerifyLimiter);
app.use("/api/order/payment/verify", paymentVerifyLimiter);

app.use("/api/auth", userRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/address", addressRoutes);
app.use("/api/product", productRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/page-settings", pageSettingsRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api", razorpayRoutes);
app.use("/api/razorpay", razorpayRoutes);
app.use("/api/shipping", shiprocketRoutes);
app.use("/api/mobile", mobileRoutes);   // ← mobile-only aggregated API
app.use("/api/b2b", b2bRoutes);         // ← dedicated B2B wholesale platform API
app.use("/api/rewards", rewardsRoutes); // ← B2C reward points system
app.use("/api/admin/rewards", rewardsRoutes); // ← Admin rewards management
app.post("/delivery-update", handleShiprocketWebhook);

app.all("/", (req, res) => {
    if (req.method === "POST") {
        return handleShiprocketWebhook(req, res);
    }
    return res.status(200).json({ success: true, message: "Green Fibre API is running" });
});

app.get("/api/health", (_req, res) => {
    res.status(200).json({ success: true, message: "OK" });
});

app.use((err, _req, res, _next) => {
    if (err?.message?.startsWith("CORS not allowed")) {
        return res.status(403).json({ message: err.message });
    }
    console.error("Unhandled error:", err);
    return res.status(500).json({ message: "Internal server error" });
});

app.listen(port, host, () => {
    console.log(`Server is listening at: http://${host}:${port}`);
});

// Connect to MongoDB with graceful background reconnection
connectDB().catch((err) => {
    console.warn(`Initial DB connection attempt warning: ${err.message || err}`);
});

