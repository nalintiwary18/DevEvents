// lib/mongodb.ts
// Centralized, typed MongoDB connection helper for Next.js (App Router + TypeScript)
// - Uses a global cache to avoid creating multiple connections during dev HMR
// - Exposes a single async function to get a ready Mongoose instance
// - Avoids `any` by leveraging Mongoose types

import mongoose, { Mongoose } from "mongoose";

// The MongoDB connection string. Keep it in .env (MONGODB_URI) and NEVER hard‑code secrets.
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI || MONGODB_URI.length === 0) {
  throw new Error(
    "Missing MONGODB_URI. Please set it in your environment (e.g., .env) before starting the app."
  );
}

// Create a narrowed, strictly typed URI for use below (avoids TS 'string | undefined').
const MONGODB_URI_STRICT: string = MONGODB_URI;

// Augment the Node global type to hold a cached connection across reloads.
// This prevents creating multiple connections in development (hot reload/HMR).
declare global {
  // eslint-disable-next-line no-var
  var _mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  } | undefined;
}

// Use the existing cached value if present, otherwise initialize it.
let cached = globalThis._mongoose;
if (!cached) {
  cached = globalThis._mongoose = { conn: null, promise: null };
}

/**
 * Establishes (or reuses) a Mongoose connection.
 * - In production, this will connect once for the life of the server process.
 * - In development, the connection is cached on `globalThis` to survive HMR.
 */
export async function connectToDatabase(): Promise<Mongoose> {
  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    // You can pass options here if needed; Mongoose v9+ has sane defaults.
    // Keeping options minimal reduces maintenance and avoids deprecations.
    cached!.promise = mongoose.connect(MONGODB_URI_STRICT);
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (err) {
    // If the connection fails, clear the cached promise so future calls can retry.
    cached!.promise = null;
    throw err;
  }

  return cached!.conn;
}

/**
 * Optional helper to gracefully close the connection, useful for scripts/tests.
 * Not typically used in long‑running Next.js servers.
 */
export async function disconnectFromDatabase(): Promise<void> {
  if (cached?.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
  }
}
