import mongoose from "mongoose";
import { db } from "../../../lib/db.js";

export async function GET() {
  try {
    await db();
    return Response.json({
      ok: true,
      db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      uptime: process.uptime()
    });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}