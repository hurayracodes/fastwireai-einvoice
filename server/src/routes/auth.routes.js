import { Router } from "express";
import {
  signup,
  login,
  me,
  logout,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { signupLimiter, loginLimiter, resetLimiter } from "../middleware/rateLimit.js";
import { doubleCsrfProtection, sendCsrfToken } from "../middleware/csrf.js";
import { requireAuth } from "../middleware/auth.js";
import {
  signupSchema,
  loginSchema,
  forgotSchema,
  resetSchema,
} from "../validators/auth.validator.js";

const router = Router();

router.get("/csrf-token", sendCsrfToken);
router.get("/me", requireAuth, me);

router.use(doubleCsrfProtection); // neeche wale POST routes protected
router.post("/signup", signupLimiter, validate(signupSchema), signup);
router.post("/login", loginLimiter, validate(loginSchema), login);
router.post("/logout", requireAuth, logout);
router.post("/forgot-password", resetLimiter, validate(forgotSchema), forgotPassword);
router.post("/reset-password", resetLimiter, validate(resetSchema), resetPassword);

export default router;