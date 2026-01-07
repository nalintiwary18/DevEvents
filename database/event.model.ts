// database/event.model.ts
// Strongly-typed Mongoose Event model with slug generation and date/time normalization.

import mongoose, { Schema, model, models, HydratedDocument } from "mongoose";

// Helper: basic slugify (URL-friendly) that keeps letters/numbers and single dashes.
function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’`]/g, "") // remove apostrophes
    .replace(/[^a-z0-9]+/g, "-") // non-alphanumeric -> dash
    .replace(/^-+|-+$/g, ""); // trim leading/trailing dashes
}

// Helper: normalize date string to ISO (YYYY-MM-DD). Accepts many inputs parsable by Date.
function normalizeDateToISO(dateStr: string): string {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) throw new Error("Invalid date provided");
  // Construct date-only ISO (no timezone ambiguity): YYYY-MM-DD
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Helper: normalize time to 24h HH:mm, accepting inputs like `7pm`, `07:05`, `7:05 PM`, etc.
function normalizeTimeToHHmm(timeStr: string): string {
  const raw = timeStr.trim();
  // Try to parse using Date by building a fake date with the time.
  // Supports many human formats reliably enough for normalization.
  const test = new Date(`1970-01-01T${raw}`);
  if (!isNaN(test.getTime())) {
    const hh = String(test.getHours()).padStart(2, "0");
    const mm = String(test.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  // Fallback manual parse for formats like "7pm", "7:5pm", etc.
  const m = raw.match(/^(\d{1,2})(?::(\d{1,2}))?\s*([ap]m)?$/i);
  if (!m) throw new Error("Invalid time provided");
  let hour = parseInt(m[1], 10);
  let minute = m[2] ? parseInt(m[2], 10) : 0;
  const ampm = m[3]?.toLowerCase();
  if (ampm === "pm" && hour < 12) hour += 12;
  if (ampm === "am" && hour === 12) hour = 0;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    throw new Error("Invalid time provided");
  }
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

// Event Schema Type
export interface Event {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string; // normalized YYYY-MM-DD
  time: string; // normalized HH:mm
  mode: string; // e.g., online, offline, hybrid
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export type EventDocument = HydratedDocument<Event>;

const nonEmptyString = {
  type: String,
  required: true,
  trim: true,
  validate: {
    validator: (v: string) => typeof v === "string" && v.trim().length > 0,
    message: "Field must be a non-empty string",
  },
};

const arrayOfNonEmptyStrings = (required = true) => ({
  type: [String],
  required,
  validate: {
    validator: (arr: unknown) =>
      Array.isArray(arr) && arr.length > 0 && arr.every((s) => typeof s === "string" && s.trim().length > 0),
    message: "Must be a non-empty array of non-empty strings",
  },
});

const EventSchema = new Schema<Event>(
  {
    title: nonEmptyString,
    // Slug is auto-generated in pre-save, so not marked required at validator time
    slug: { type: String, unique: true, index: true, trim: true },
    description: nonEmptyString,
    overview: nonEmptyString,
    image: nonEmptyString,
    venue: nonEmptyString,
    location: nonEmptyString,
    date: nonEmptyString, // normalized to YYYY-MM-DD in pre-save
    time: nonEmptyString, // normalized to HH:mm in pre-save
    mode: nonEmptyString,
    audience: nonEmptyString,
    agenda: arrayOfNonEmptyStrings(true),
    organizer: nonEmptyString,
    tags: arrayOfNonEmptyStrings(true),
  },
  {
    timestamps: true, // auto-generate createdAt/updatedAt
    versionKey: false,
    strict: true,
  }
);

// Ensure a unique index at the schema level as well (defensive, redundant with 'unique: true').
EventSchema.index({ slug: 1 }, { unique: true });

// Pre-save hook: generate slug (only if title changed) and normalize date/time.
EventSchema.pre("save", function () {
  const doc = this as EventDocument;

  // Generate/update slug only when title is modified or slug missing.
  if (doc.isModified("title") || !doc.slug) {
    doc.slug = toSlug(doc.title);
  }

  // Normalize and validate date (to YYYY-MM-DD) and time (to HH:mm)
  try {
    doc.date = normalizeDateToISO(doc.date);
    doc.time = normalizeTimeToHHmm(doc.time);
  } catch (err) {
    throw err as Error;
  }

  // Final guard for required fields not being empty strings
  const requiredKeys: (keyof Event)[] = [
    "title",
    "slug",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "organizer",
  ];
  for (const k of requiredKeys) {
    const v = (doc as unknown as Record<string, unknown>)[k];
    if (typeof v !== "string" || v.trim().length === 0) {
      throw new Error(`${String(k)} is required`);
    }
  }

  if (!Array.isArray(doc.agenda) || doc.agenda.length === 0)
    throw new Error("agenda is required");
  if (!Array.isArray(doc.tags) || doc.tags.length === 0)
    throw new Error("tags is required");
});

export const EventModel = (models.Event as mongoose.Model<Event>) || model<Event>("Event", EventSchema);

export default EventModel;
