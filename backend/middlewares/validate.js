const ApiError = require("../utils/apiError");

// Generic Zod validation middleware factory
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, "Validation failed", result.error.flatten());
  }
  req.body = result.data;
  next();
};

module.exports = validate;
