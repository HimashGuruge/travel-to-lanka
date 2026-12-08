import mongoose from "mongoose";

const { Schema, model } = mongoose;

/* ---------- Destination ---------- */
const DestinationSchema = new Schema(
  {
    name: { type: String, required: true },
    tag: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    linkLabel: { type: String, default: "" },
    linkUrl: { type: String, default: "" },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

/* ---------- Mountain (top-10 table) ---------- */
const MountainSchema = new Schema(
  {
    rank: { type: Number, required: true },
    name: { type: String, required: true },
    heightMeters: { type: String, required: true },
    heightFeet: { type: String, required: true },
    district: { type: String, required: true },
    note: { type: String, default: "" }
  },
  { timestamps: true }
);

/* ---------- Mountain detail (long descriptions) ---------- */
const MountainDetailSchema = new Schema(
  {
    title: { type: String, required: true },
    note: { type: String, required: true },
    linkLabel: { type: String, default: "" },
    linkUrl: { type: String, default: "" },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

/* ---------- Fact ---------- */
const FactSchema = new Schema(
  {
    value: { type: String, required: true },
    label: { type: String, required: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

/* ---------- History section ----------
   blocks[].items[] is either:
     { type: "list", label, text }
     { type: "table", headers: [..], rows: [[..]] }
------------------------------------------------ */
const HistoryListSchema = new Schema(
  { type: { type: String, enum: ["list"], default: "list" }, label: String, text: String },
  { _id: false }
);
const HistoryTableSchema = new Schema(
  { type: { type: String, enum: ["table"], default: "table" }, headers: [String], rows: [[String]] },
  { _id: false }
);
const HistoryBlockSchema = new Schema(
  {
    heading: { type: String, default: "" },
    items: [{ type: Schema.Types.Mixed, default: {} }]
  },
  { _id: false }
);
const HistorySectionSchema = new Schema(
  {
    title: { type: String, required: true },
    lead: { type: String, default: "" },
    blocks: [HistoryBlockSchema],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

/* ---------- Film ----------
   category: "classic" | "modern" | "commercial"
------------------------------------------------ */
const FilmLinkSchema = new Schema({ label: String, url: String }, { _id: false });
const FilmSchema = new Schema(
  {
    category: { type: String, enum: ["classic", "modern", "commercial"], required: true },
    title: { type: String, required: true },
    year: { type: Number, default: 0 },
    director: { type: String, default: "" },
    note: { type: String, default: "" },
    links: [FilmLinkSchema],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

/* ---------- Trip inquiry (from Plan your trip form) ---------- */
const InquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "" },
    travelDate: { type: String, default: "" },
    message: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

/* Reuse already-compiled models so Next.js hot reloads don't re-register
   schemas (OverwriteModelError). */
const useModel = (name, schema) => mongoose.models[name] || model(name, schema);

export const Destination = useModel("Destination", DestinationSchema);
export const Mountain = useModel("Mountain", MountainSchema);
export const MountainDetail = useModel("MountainDetail", MountainDetailSchema);
export const Fact = useModel("Fact", FactSchema);
export const HistorySection = useModel("HistorySection", HistorySectionSchema);
export const Film = useModel("Film", FilmSchema);
export const Inquiry = useModel("Inquiry", InquirySchema);