import mongoose from "mongoose";
import { env } from "./env.js";

let memoryServer = null;
let dbMode = "mongodb";

export function getDbStatus() {
  const readyState = mongoose.connection.readyState;
  const stateMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return {
    status: stateMap[readyState] || "unknown",
    mode: dbMode,
  };
}

export async function connectDB(uriOverride) {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  let connectionUri = uriOverride || env.mongodbUri;

  if (!uriOverride && env.useInMemoryDb) {
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    memoryServer = await MongoMemoryServer.create();
    connectionUri = memoryServer.getUri();
    dbMode = "in-memory-dev";
    console.warn(
      "[CareAccess DB] Running with ephemeral in-memory MongoDB (USE_IN_MEMORY_DB=true). Configure MONGODB_URI for persistent storage."
    );
  } else {
    dbMode = "mongodb";
  }

  try {
    await mongoose.connect(connectionUri, {
      serverSelectionTimeoutMS: 5000,
    });
  } catch (error) {
    if (!env.isProduction && !env.useInMemoryDb && !uriOverride) {
      console.error(
        "[CareAccess DB] Could not connect to MongoDB at MONGODB_URI. Set a valid MongoDB / Atlas MONGODB_URI in server/.env, or set USE_IN_MEMORY_DB=true for temporary local demo mode."
      );
    }
    throw error;
  }

  console.info(`[CareAccess DB] Connected (${dbMode})`);
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
