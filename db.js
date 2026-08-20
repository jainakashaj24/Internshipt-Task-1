import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

let cached = global._mongoose;
if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

/**
 * Connects to MongoDB if MONGODB_URI is configured.
 * Returns null if no URI is set, so callers can fall back to
 * static/in-memory data instead of crashing the app.
 */
export async function connectDB() {
  if (!MONGODB_URI) return null;

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    cached.promise = null;
    return null;
  }

  return cached.conn;
}
