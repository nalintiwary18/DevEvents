// database/booking.model.ts
// Strongly-typed Mongoose Booking model with reference and email validation.

import mongoose, { Schema, model, models, HydratedDocument, Types } from "mongoose";
import EventModel from "./event.model"; // used to verify referenced event existence

export interface Booking {
  eventId: Types.ObjectId; // reference to Event
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type BookingDocument = HydratedDocument<Booking>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

const BookingSchema = new Schema<Booking>(
  {
    eventId: { type: Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (v: string) => emailRegex.test(v),
        message: "Invalid email format",
      },
    },
  },
  {
    timestamps: true, // auto-generate createdAt/updatedAt
    versionKey: false,
    strict: true,
  }
);

// Index for faster event lookups
BookingSchema.index({ eventId: 1 });

// Pre-save: ensure referenced Event exists and email is valid.
BookingSchema.pre("save", async function () {
  const doc = this as BookingDocument;

  // Validate email again defensively (in addition to schema validator)
  if (!doc.email || !emailRegex.test(doc.email)) {
    throw new Error("Invalid email format");
  }

  const exists = await EventModel.exists({ _id: doc.eventId });
  if (!exists) throw new Error("Referenced event does not exist");
});

export const BookingModel = (models.Booking as mongoose.Model<Booking>) || model<Booking>("Booking", BookingSchema);

export default BookingModel;
