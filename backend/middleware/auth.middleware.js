import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, "..", ".env");

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

const readLocalEnvFile = () => {
  try {
    if (fs.existsSync(envPath)) {
      return dotenv.parse(fs.readFileSync(envPath, "utf8"));
    }
  } catch {
    // Ignore read errors and fall back to process.env
  }
  return {};
};

const getAdminConfig = () => {
  const fileEnv = readLocalEnvFile();
  const username = (
    process.env.ADMIN_USERNAME ||
    fileEnv.ADMIN_USERNAME ||
    fileEnv.USERNAME ||
    process.env.USERNAME ||
    ""
  ).trim();
  const password =
    process.env.ADMIN_PASSWORD ||
    fileEnv.ADMIN_PASSWORD ||
    fileEnv.PASSWORD ||
    process.env.PASSWORD ||
    "";
  const secret =
    process.env.ADMIN_SECRET ||
    fileEnv.ADMIN_SECRET ||
    fileEnv.SECRET ||
    process.env.SECRET ||
    "";
  return { username, password, secret };
};

const safeEqual = (a, b) => {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
};

const toBase64Url = (input) =>
  Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

const fromBase64Url = (input) => {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLength), "base64").toString("utf8");
};

const signToken = (payload, secret) => {
  const header = toBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = toBase64Url(JSON.stringify(payload));
  const data = `${header}.${body}`;
  const signature = crypto
    .createHmac("sha256", secret)
    .update(data)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  return `${data}.${signature}`;
};

const verifyToken = (token, secret) => {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [header, body, sig] = parts;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${header}.${body}`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  if (!safeEqual(sig, expected)) return null;

  try {
    const payload = JSON.parse(fromBase64Url(body));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
};

const adminLogin = (req, res) => {
  const { username: configuredUser, password: configuredPass, secret } =
    getAdminConfig();

  if (!configuredUser || !configuredPass || !secret) {
    return res.status(500).json({
      status: false,
      message:
        "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_SECRET in backend/.env.",
      data: null,
    });
  }

  const submittedUser = String(req.body?.username || "").trim();
  const submittedPass = String(req.body?.password || "");

  if (!submittedUser || !submittedPass) {
    return res.status(400).json({
      status: false,
      message: "Please enter both username and password.",
      data: null,
    });
  }

  const userOk = safeEqual(submittedUser, configuredUser);
  const passOk = safeEqual(submittedPass, configuredPass);

  if (!userOk || !passOk) {
    return res.status(401).json({
      status: false,
      message: "Invalid username or password.",
      data: null,
    });
  }

  const exp = Date.now() + TOKEN_TTL_MS;
  const token = signToken(
    { sub: configuredUser, role: "admin", iat: Date.now(), exp },
    secret
  );

  return res.status(200).json({
    status: true,
    message: "Signed in successfully.",
    data: {
      token,
      username: configuredUser,
      role: "admin",
      expiresAt: exp,
    },
  });
};

const requireAdmin = (req, res, next) => {
  const { secret } = getAdminConfig();
  if (!secret) {
    return res.status(500).json({
      status: false,
      message: "Admin secret is not configured on the server.",
      data: null,
    });
  }

  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  const payload = verifyToken(token, secret);
  if (!payload) {
    return res.status(401).json({
      status: false,
      message: "Admin authentication required. Please sign in again.",
      data: null,
    });
  }

  req.admin = { username: payload.sub, role: payload.role };
  return next();
};

const getAdminMe = (req, res) => {
  return res.status(200).json({
    status: true,
    message: "Authenticated.",
    data: req.admin,
  });
};

export { adminLogin, requireAdmin, getAdminMe };
