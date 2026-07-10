const express = require("express");
const router = express.Router();
const { login, createPassword, refresh, logout, forgotPassword, getMe, socketToken } = require("../controllers/authController");
// (signup is mounted separately in server.js via /api/auth/signupRoutes)
const { protect } = require("../middlewares/auth");
const { authLimiter } = require("../middlewares/rateLimiter");

router.post("/login", authLimiter, login);
router.post("/create-password", authLimiter, createPassword);
router.post("/forgot-password", authLimiter, forgotPassword);
router.post("/refresh", refresh);
// best-effort logout: always clear cookies even if access token is invalid/expired
router.post("/logout", logout);
router.get("/me", protect, getMe);
router.get("/socket-token", protect, socketToken);

module.exports = router;

