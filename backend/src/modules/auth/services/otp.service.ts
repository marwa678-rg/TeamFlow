import { randomInt } from "node:crypto";
import bcrypt from "bcrypt";

// Generate OTP and expiration time
export const generateOtp = (): {
  otp: string;
  otpExpiresAt: Date;
} => {
  const otp = randomInt(0, 1_000_000).toString().padStart(6, "0");

  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  return { otp, otpExpiresAt };
};

// Hash OTP
export const hashOtp = async (otp: string): Promise<string> => {
  return bcrypt.hash(otp, 10);
};

// Compare OTP
export const compareOtp = async (
  otp: string,
  otpHash: string,
): Promise<boolean> => {
  return bcrypt.compare(otp, otpHash);
};
