import { db } from "../../../lib/db.js";
import { Mountain, MountainDetail } from "../../../lib/models.js";

export async function GET() {
  try {
    await db();
    const [rows, details] = await Promise.all([
      Mountain.find().sort({ rank: 1 }).lean(),
      MountainDetail.find().sort({ order: 1 }).lean()
    ]);
    return Response.json({ ok: true, rows, details });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}