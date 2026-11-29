import app from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { ensureResourcesSeeded } from "./services/resourceSeed.js";

async function startServer() {
  try {
    await connectDB();
    await ensureResourcesSeeded();

    const server = app.listen(env.port, () => {
      console.info(
        `[CareAccess API] Listening on http://localhost:${env.port} (${env.nodeEnv})`
      );
    });

    const shutdown = async () => {
      console.info("[CareAccess API] Shutting down gracefully...");
      server.close(async () => {
        await disconnectDB();
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("[CareAccess API] Startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
