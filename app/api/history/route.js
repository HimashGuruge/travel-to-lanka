import { db } from "../../../lib/db.js";
import { HistorySection } from "../../../lib/models.js";

export async function GET() {
  try {
    await db();
    const items = await HistorySection.find().sort({ order: 1 }).lean();
    return Response.json({ ok: true, items });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}