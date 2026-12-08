import { db } from "../../../lib/db.js";
import { Inquiry } from "../../../lib/models.js";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email } = body || {};
    if (!name || !email) {
      return Response.json(
        { ok: false, error: "Name and email are required." },
        { status: 400 }
      );
    }
    const inquiry = await Inquiry.create(body);
    return Response.json({ ok: true, id: inquiry._id }, { status: 201 });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}