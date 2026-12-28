import crypto from "node:crypto";
import { doubleCsrf } from "csrf-csrf";

const isProd = process.env.NODE_ENV === "production";
export const cookieOptions = { httpOnly: true, secure: isProd, sameSite: "strict", path: "/" };

const { generateCsrfToken, doubleCsrfProtection } = doubleCsrf({
  getSecret: () => process.env.CSRF_SECRET,
  getSessionIdentifier: (req) => req.cookies.sid || "",
  cookieName: isProd ? "__Host-csrf" : "csrf",
  cookieOptions,
  getCsrfTokenFromRequest: (req) => req.headers["x-csrf-token"],
});

export const newSessionId = (res) => {
  const sid = crypto.randomUUID();
  res.cookie("sid", sid, cookieOptions);
  return sid;
};

export function sendCsrfToken(req, res) {
  if (!req.cookies.sid) req.cookies.sid = newSessionId(res);
  res.json({ csrfToken: generateCsrfToken(req, res, { overwrite: true }) });
}

export { doubleCsrfProtection };