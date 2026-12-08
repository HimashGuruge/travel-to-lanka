import { db } from "../../../lib/db.js";
import { Film } from "../../../lib/models.js";

export async function GET() {
  try {
    await db();
    const items = await Film.find().sort({ category: 1, order: 1 }).lean();
    return Response.json({ ok: true, items });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}