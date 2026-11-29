import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const isProduction = process.env.NODE_ENV === "production";

if (isProduction && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable must be set in production.");
}

if (isProduction && !process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI environment variable must be set in production.");
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction,
  port: Number(process.env.PORT) || 5001,
  mongodbUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/careaccess_ai",
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === "true" && !isProduction,
  jwtSecret:
    process.env.JWT_SECRET ||
    "careaccess_dev_only_secret_change_before_production_2026",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  jwtRememberExpiresIn: process.env.JWT_REMEMBER_EXPIRES_IN || "7d",
  clientUrls: (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || "",
  geminiModel: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
  openaiApiKey: process.env.OPENAI_API_KEY?.trim() || "",
  openaiModel: process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini",
};
