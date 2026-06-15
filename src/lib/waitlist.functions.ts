import { createServerFn } from "@tanstack/react-start";
import { getRequestIP, getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";

// In-memory store. Worker instances are stateless across cold starts; within
// a warm instance this is enough to demonstrate live counters, dedup, and
// rate limiting without a database. Swap for Lovable Cloud (Supabase) when
// you want true persistence.
type Entry = {
  name: string;
  company: string;
  email: string;
  role: string;
  createdAt: number;
  queueNumber: number;
};

type Store = {
  entries: Entry[];
  baseCount: number;
  totalSlots: number;
  // rate-limit buckets: key -> sliding window of attempt timestamps
  attemptsByIp: Map<string, number[]>;
  attemptsByEmail: Map<string, number[]>;
};

const g = globalThis as unknown as { __waitlist?: Store };

if (!g.__waitlist) {
  g.__waitlist = {
    entries: [],
    baseCount: 247,
    totalSlots: 6,
    attemptsByIp: new Map(),
    attemptsByEmail: new Map(),
  };
}

const store = g.__waitlist;

// Rate-limit configuration
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_IP = 5;
const MAX_PER_EMAIL = 2;
const MIN_INTERVAL_MS = 5 * 1000; // 5s anti-spam burst

function pruneAndCount(map: Map<string, number[]>, key: string, now: number) {
  const arr = (map.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  map.set(key, arr);
  return arr;
}

export const submitSchema = z.object({
  name: z
    .string({ required_error: "Required" })
    .trim()
    .min(2, "At least 2 characters")
    .max(80, "Too long"),
  company: z
    .string({ required_error: "Required" })
    .trim()
    .min(2, "At least 2 characters")
    .max(120, "Too long"),
  email: z
    .string({ required_error: "Required" })
    .trim()
    .toLowerCase()
    .email("Enter a valid email")
    .max(255, "Too long"),
  role: z
    .string({ required_error: "Required" })
    .trim()
    .min(2, "At least 2 characters")
    .max(80, "Too long"),
});

export type WaitlistInput = z.infer<typeof submitSchema>;

// Server accepts an optional honeypot field; if filled, treated as spam.
const serverSchema = submitSchema.extend({
  website: z.string().max(255).optional(),
});

function maskName(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts
    .map((p) => (p.length <= 1 ? p : `${p[0]}${"•".repeat(Math.min(p.length - 1, 4))}`))
    .join(" ");
}

export const getWaitlistStats = createServerFn({ method: "GET" }).handler(async () => {
  const slotsTaken = Math.min(store.entries.length, store.totalSlots);
  return {
    totalSlots: store.totalSlots,
    slotsLeft: Math.max(0, store.totalSlots - slotsTaken),
    onWaitlist: store.baseCount + store.entries.length,
    isFull: slotsTaken >= store.totalSlots,
  };
});

export const getWaitlistQueue = createServerFn({ method: "GET" }).handler(async () => {
  const slotsTaken = Math.min(store.entries.length, store.totalSlots);
  const totalOnList = store.baseCount + store.entries.length;
  // Real entries first (newest at the end — show newest first as "live")
  const real = [...store.entries]
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((e) => ({
      queueNumber: e.queueNumber,
      name: maskName(e.name),
      company: e.company,
      role: e.role,
      createdAt: e.createdAt,
      isReal: true as const,
    }));
  return {
    isFull: slotsTaken >= store.totalSlots,
    totalOnList,
    totalSlots: store.totalSlots,
    entries: real,
  };
});

export const submitWaitlist = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => serverSchema.parse(raw))
  .handler(async ({ data }) => {
    const now = Date.now();

    // Honeypot: if filled, fake success without recording
    if (data.website && data.website.trim().length > 0) {
      return {
        ok: true as const,
        queueNumber: store.baseCount + store.entries.length + 1,
        onWaitlist: store.baseCount + store.entries.length,
        slotsLeft: Math.max(0, store.totalSlots - store.entries.length),
      };
    }

    // Resolve client IP from headers (Workers / proxies)
    let ip = "unknown";
    try {
      ip =
        getRequestIP({ xForwardedFor: true }) ??
        getRequestHeader("cf-connecting-ip") ??
        getRequestHeader("x-real-ip") ??
        "unknown";
    } catch {
      ip = "unknown";
    }

    // Per-IP rate limit
    const ipAttempts = pruneAndCount(store.attemptsByIp, ip, now);
    if (ipAttempts.length >= MAX_PER_IP) {
      throw new Error("RATE_LIMITED");
    }
    if (ipAttempts.length > 0 && now - ipAttempts[ipAttempts.length - 1] < MIN_INTERVAL_MS) {
      throw new Error("TOO_FAST");
    }

    // Per-email rate limit
    const emailAttempts = pruneAndCount(store.attemptsByEmail, data.email, now);
    if (emailAttempts.length >= MAX_PER_EMAIL) {
      throw new Error("RATE_LIMITED");
    }

    // Capacity
    const slotsTaken = Math.min(store.entries.length, store.totalSlots);
    if (slotsTaken >= store.totalSlots) {
      throw new Error("WAITLIST_FULL");
    }

    // Duplicate email
    const exists = store.entries.find((e) => e.email === data.email);
    if (exists) {
      // record attempt to discourage hammering
      ipAttempts.push(now);
      store.attemptsByIp.set(ip, ipAttempts);
      throw new Error("ALREADY_REGISTERED");
    }

    const queueNumber = store.baseCount + store.entries.length + 1;
    const entry: Entry = {
      name: data.name,
      company: data.company,
      email: data.email,
      role: data.role,
      createdAt: now,
      queueNumber,
    };
    store.entries.push(entry);

    // record successful attempt against both buckets
    ipAttempts.push(now);
    store.attemptsByIp.set(ip, ipAttempts);
    emailAttempts.push(now);
    store.attemptsByEmail.set(data.email, emailAttempts);

    return {
      ok: true as const,
      queueNumber,
      onWaitlist: store.baseCount + store.entries.length,
      slotsLeft: Math.max(0, store.totalSlots - store.entries.length),
    };
  });
