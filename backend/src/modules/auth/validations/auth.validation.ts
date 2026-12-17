import Joi from "joi";

//User Registration Validation
export const registerValidation = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),
  email: Joi.string().trim().email().lowercase().required(),
  password: Joi.string().min(8).required(),
});

//login Validation
export const loginValidation = Joi.object({
  email: Joi.string().trim().email().lowercase().required(),
  password: Joi.string().required(),
});

//verifyOtp
export const verifyOtpValidation = Joi.object({
  email: Joi.string().trim().email().lowercase().required(),
  otp: Joi.string()
    .length(6)
    .pattern(/^[0-9]+$/)
    .required(),
});

// Resend OTP Validation
export const resendOtpValidation = Joi.object({
  email: Joi.string().trim().email().lowercase().required(),
});
