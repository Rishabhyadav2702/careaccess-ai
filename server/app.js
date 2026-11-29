import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { getDbStatus } from "./config/db.js";
import { env } from "./config/env.js";
import { csrfProtection } from "./middleware/auth.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { apiLimiter } from "./middleware/rateLimiters.js";
import aiRoutes from "./routes/aiRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import symptomRoutes from "./routes/symptomRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { isLiveAiConfigured } from "./services/aiService.js";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientUrls.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy: origin not allowed"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "256kb" }));
app.use(cookieParser());
app.use("/api", apiLimiter, csrfProtection);

app.get("/api/healthz", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "careaccess-ai-api",
    timestamp: new Date().toISOString(),
    database: getDbStatus(),
    aiMode: isLiveAiConfigured() ? "live-ai" : "demo",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/resources", resourceRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
