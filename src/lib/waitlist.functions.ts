import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// In-memory store. Worker instances are stateless across cold starts, but
// within a warm instance this is enough to demonstrate live counters and
// duplicate-email rejection without a database. Swap for Lovable Cloud
// (Supabase table) when you want true persistence.
type Entry = {
  name: string;
  company: string;
  email: string;
  role: string;
  createdAt: number;
  queueNumber: number;
};

const g = globalThis as unknown as {
  __waitlist?: { entries: Entry[]; baseCount: number; totalSlots: number };
};

if (!g.__waitlist) {
  g.__waitlist = { entries: [], baseCount: 247, totalSlots: 6 };
}

const store = g.__waitlist;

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

export const getWaitlistStats = createServerFn({ method: "GET" }).handler(async () => {
  const slotsTaken = Math.min(store.entries.length, store.totalSlots);
  return {
    totalSlots: store.totalSlots,
    slotsLeft: Math.max(0, store.totalSlots - slotsTaken),
    onWaitlist: store.baseCount + store.entries.length,
    isFull: slotsTaken >= store.totalSlots,
  };
});

export const submitWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => submitSchema.parse(data))
  .handler(async ({ data }) => {
    const slotsTaken = Math.min(store.entries.length, store.totalSlots);
    if (slotsTaken >= store.totalSlots) {
      throw new Error("WAITLIST_FULL");
    }
    const exists = store.entries.find((e) => e.email === data.email);
    if (exists) {
      throw new Error("ALREADY_REGISTERED");
    }
    const queueNumber = store.baseCount + store.entries.length + 1;
    const entry: Entry = { ...data, createdAt: Date.now(), queueNumber };
    store.entries.push(entry);
    return {
      ok: true as const,
      queueNumber,
      onWaitlist: store.baseCount + store.entries.length,
      slotsLeft: Math.max(0, store.totalSlots - store.entries.length),
    };
  });
