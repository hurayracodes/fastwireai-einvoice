import { z } from "zod";

export const signupSchema = z.strictObject({
  name: z.string().trim().min(2).max(60).regex(/^[^<>]+$/, "Invalid characters in name"),
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128)
    .regex(/[a-z]/, "Add a lowercase letter")
    .regex(/[A-Z]/, "Add an uppercase letter")
    .regex(/[0-9]/, "Add a number"),
});

// login validation schema
export const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
  password: z.string().min(1).max(128),
});

// forgot password validation
export const forgotSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email().max(254)),
});

export const resetSchema = z.strictObject({
  token: z.string().regex(/^[a-f0-9]{64}$/, "Invalid token"),
  password: signupSchema.shape.password,
});