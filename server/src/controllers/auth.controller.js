import User from "../models/user.model.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { cookieOptions, newSessionId } from "../middleware/csrf.js";
import crypto from "node:crypto";
import mongoose from "mongoose";
import { sendResetEmail } from "../services/email.service.js";

export async function signup(req, res) {
  const { name, email, password } = req.body; // role/plan user set nahi kar sakta

  try {
    const user = await User.create({ name, email, password });
    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Unable to create account with these details" });
    }
    throw error;
  }
}

// 
const dummyHash = await argon2.hash("dummy-password-for-timing");
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role, plan: u.plan });

export async function login(req, res) {
  const { email, password } = req.body;
  const fail = () => res.status(401).json({ message: "Invalid email or password" });

  const user = await User.findOne({ email }).select(
    "+password +failedLoginAttempts +lockUntil +tokenVersion"
  );
  if (!user) {
    await argon2.verify(dummyHash, password);
    return fail();
  }
  if (user.lockUntil && user.lockUntil > new Date()) return fail();

  if (!(await user.verifyPassword(password))) {
    const updated = await User.findByIdAndUpdate(
      user._id,
      { $inc: { failedLoginAttempts: 1 } },
      { returnDocument: "after" }
    ).select("+failedLoginAttempts");

    if (updated.failedLoginAttempts >= 5) {
      await User.updateOne(
        { _id: user._id },
        { lockUntil: new Date(Date.now() + 15 * 60 * 1000), failedLoginAttempts: 0 }
      );
    }
    return fail();
  }

  // MFA banne tak MFA wale account ko token nahi milega
  if (user.mfaEnabled) return res.status(403).json({ message: "MFA verification required" });

  await User.updateOne({ _id: user._id }, { failedLoginAttempts: 0, $unset: { lockUntil: 1 } });

  const token = jwt.sign({ sub: user.id, ver: user.tokenVersion }, process.env.JWT_ACCESS_SECRET, {
    algorithm: "HS256",
    expiresIn: "15m",
  });

  newSessionId(res);
  res.cookie("accessToken", token, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  res.json({ user: publicUser(user) });
}

export function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function logout(req, res) {
  await User.updateOne({ _id: req.user._id }, { $inc: { tokenVersion: 1 } });
  res.clearCookie("accessToken", cookieOptions);
  res.json({ message: "Logged out" });
}

// password reset
const hashToken = (t) => crypto.createHash("sha256").update(t).digest("hex");

export async function forgotPassword(req, res) {
  const user = await User.findOne({ email: req.body.email });

  if (user) {
    const token = crypto.randomBytes(32).toString("hex");
    await User.updateOne(
      { _id: user._id },
      { resetPasswordToken: hashToken(token), resetPasswordExpires: new Date(Date.now() + 30 * 60 * 1000) }
    );
    const link = `${process.env.CLIENT_URL}/reset-password#token=${token}`;
    sendResetEmail(user.email, link).catch((e) => console.error("Reset email failed:", e.code));
  }

  // email maujood ho ya na ho, jawab ek hi
  res.json({ message: "If that email exists, a reset link has been sent" });
}

export async function resetPassword(req, res) {
  const user = await User.findOneAndUpdate(
    {
      resetPasswordToken: hashToken(req.body.token),
      resetPasswordExpires: mongoose.trusted({ $gt: new Date() }),
    },
    { $unset: { resetPasswordToken: 1, resetPasswordExpires: 1, lockUntil: 1 }, $inc: { tokenVersion: 1 } },
    { returnDocument: "after" }
  );
  if (!user) return res.status(400).json({ message: "Invalid or expired link" });

  user.password = req.body.password;
  await user.save(); // pre-save hook hash karega
  res.json({ message: "Password updated. Please log in." });
}