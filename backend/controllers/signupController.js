const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");
const { generateAccessToken, generateRefreshToken, setAuthCookies } = require("../utils/generateTokens");

// @desc Signup (creates user + sets password)
// @route POST /api/auth/signup
const signup = asyncHandler(async (req, res) => {
  const { name, email, employeeId, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "name, email and password are required");
  }

  if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
    throw new ApiError(500, "JWT secrets are not configured");
  }

  const existing = await User.findOne({
    $or: [{ email: email.toLowerCase() }, { employeeId }],
  });

  if (existing) {
    throw new ApiError(409, "User already exists");
  }

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase(),
    employeeId: employeeId?.trim() || undefined,
    password,
    // production-friendly default: user is active and can login immediately
    status: "active",
    isFirstLogin: false,
  });

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshTokens.push({ token: refreshToken });
  await user.save();

  setAuthCookies(res, accessToken, refreshToken);

  res.status(201).json({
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

module.exports = { signup };

