import { db } from "../../../lib/db.js";
import { Fact } from "../../../lib/models.js";

export async function GET() {
  try {
    await db();
    const items = await Fact.find().sort({ order: 1 }).lean();
    return Response.json({ ok: true, items });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}