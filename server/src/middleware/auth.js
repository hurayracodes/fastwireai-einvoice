import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export async function requireAuth(req, res, next) {
  let payload;
  try {
    payload = jwt.verify(req.cookies.accessToken, process.env.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
    });
  } catch {
    return res.status(401).json({ message: "Please log in" });
  }

  const user = await User.findById(payload.sub).select("+tokenVersion");
  if (!user || user.tokenVersion !== payload.ver) {
    return res.status(401).json({ message: "Please log in" });
  }

  req.user = user;
  next();
}