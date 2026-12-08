import { db } from "../../../lib/db.js";
import { Destination } from "../../../lib/models.js";

export async function GET() {
  try {
    await db();
    const items = await Destination.find().sort({ order: 1 }).lean();
    return Response.json({ ok: true, items });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}