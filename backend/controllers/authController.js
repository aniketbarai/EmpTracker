const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const { generateAccessToken, generateRefreshToken, setAuthCookies } = require("../utils/generateTokens");

const MAX_LOGIN_ATTEMPTS = 5;
const LOCK_TIME_MINUTES = 15;

// @desc Login with email/employeeId + password
// @route POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body; // identifier = email OR employeeId

  if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
    throw new ApiError(500, "JWT secrets are not configured");
  }

  const user = await User.findOne({
    $or: [{ email: identifier?.toLowerCase() }, { employeeId: identifier }],
  }).select("+password");

  if (!user) throw new ApiError(401, "Invalid credentials");
  if (user.isLocked()) throw new ApiError(423, "Account locked. Try again later.");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    user.loginAttempts += 1;
    if (user.loginAttempts >= MAX_LOGIN_ATTEMPTS) {
      user.lockUntil = Date.now() + LOCK_TIME_MINUTES * 60 * 1000;
    }
    await user.save();
    throw new ApiError(401, "Invalid credentials");
  }

  user.loginAttempts = 0;
  user.lockUntil = undefined;
  user.lastLogin = new Date();

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);
  user.refreshTokens.push({ token: refreshToken });
  await user.save();

  setAuthCookies(res, accessToken, refreshToken);

  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isFirstLogin: user.isFirstLogin,
    },
  });
});

// @desc First-time password creation
// @route POST /api/auth/create-password
const createPassword = asyncHandler(async (req, res) => {
  const { email, newPassword } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  if (!user) throw new ApiError(404, "User not found");
  if (!user.isFirstLogin) throw new ApiError(400, "Password already set. Use forgot password instead.");

  user.password = newPassword;
  user.isFirstLogin = false;
  await user.save();

  res.json({ success: true, message: "Password created successfully" });
});

// @desc Refresh access token
// @route POST /api/auth/refresh
const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) throw new ApiError(401, "No refresh token provided");

  if (!process.env.JWT_REFRESH_SECRET) {
    throw new ApiError(500, "JWT_REFRESH_SECRET is not configured");
  }

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id);
  if (!user || !user.refreshTokens.some((rt) => rt.token === token)) {
    throw new ApiError(401, "Invalid refresh token");
  }

  const newAccessToken = generateAccessToken(user._id, user.role);
  const newRefreshToken = generateRefreshToken(user._id);

  user.refreshTokens = user.refreshTokens.filter((rt) => rt.token !== token);
  user.refreshTokens.push({ token: newRefreshToken });
  await user.save();

  setAuthCookies(res, newAccessToken, newRefreshToken);
  res.json({ success: true });
});

// @desc Logout (clears current device session)
// @route POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  // best-effort: always clear cookies, optionally revoke refresh token
  const refreshToken = req.cookies?.refreshToken;

  if (refreshToken && req.user) {
    req.user.refreshTokens = req.user.refreshTokens.filter((rt) => rt.token !== refreshToken);
    await req.user.save();
  }

  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.json({ success: true, message: "Logged out successfully" });
});

// @desc Forgot password - issues reset (email/OTP dispatch is a stub here)
// @route POST /api/auth/forgot-password
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  // Always respond success to avoid user enumeration
  if (user) {
    // TODO integrate email/OTP provider; generate short-lived reset token here
  }
  res.json({ success: true, message: "If that account exists, a reset link/OTP has been sent" });
});

// @desc Get current logged-in user
// @route GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});


// @desc Mint a short-lived token for Socket.IO handshake
// @route GET /api/auth/socket-token
const socketToken = asyncHandler(async (req, res) => {
  // req.user is set by protect
  const accessToken = generateAccessToken(req.user._id, req.user.role);
  // Keep it short-lived; socket uses this only for the WS auth middleware
  // We don't change JWT secrets—just return a token.
  res.json({ success: true, token: accessToken });
});

module.exports = { login, createPassword, refresh, logout, forgotPassword, getMe, socketToken };
