import mongoose from "mongoose";

/**
 * Cached Mongoose connection — reused across route handlers and server
 * components so `next dev` hot reloads don't open a new pool each time.
 */
const cached = global._mongoose ?? (global._mongoose = { conn: null, promise: null });

export async function db() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI, { bufferCommands: false });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}