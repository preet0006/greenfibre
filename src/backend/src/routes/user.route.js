import express from "express";
import {
    registerUser,
    verifyOtp,
    loginUser,
    logoutUser,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile,
    submitAccountDeletionRequest,
    resendOtp,
    forgotPassword,
    resetPassword,
    updatePassword,
    refreshToken,
    requestLoginOtp,
    verifyLoginOtp,
    googleAuthLogin,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/resend-otp", resendOtp);
router.post("/otp/request", requestLoginOtp);
router.post("/otp/verify", verifyLoginOtp);
router.post("/google", googleAuthLogin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/refresh-token", refreshToken);
router.post("/auth/refresh", refreshToken);
router.post("/account-deletion-request", submitAccountDeletionRequest);

// Protected routes (logged-in users)
router.post("/logout", authMiddleware, logoutUser);
router.get("/me", authMiddleware, getUserProfile);
router.get("/profile", authMiddleware, getUserProfile);
router.put(
    "/update-profile",
    authMiddleware,
    upload.single("profile_image"),
    updateUserProfile
);
router.put("/update-password", authMiddleware, updatePassword);
router.delete("/delete-account", authMiddleware, deleteUserProfile);
router.delete("/account", authMiddleware, deleteUserProfile);

export default router;

