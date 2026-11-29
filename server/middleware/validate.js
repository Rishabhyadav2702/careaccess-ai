import { validationResult } from "express-validator";

export function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((item) => ({
    field: item.path,
    message: item.msg,
  }));

  return res.status(400).json({
    success: false,
    message: errors[0]?.message || "Validation failed.",
    errors,
  });
}
