import { z } from "zod";

const text = (max) => z.string().trim().max(max);

const item = z.strictObject({
  description: text(200).min(1),
  quantity: z.number().positive().max(100000),
  unitPriceCents: z.number().int().min(0).max(100000000),
  vatRate: z.number().min(0).max(30),
});

// ownerId, number, totals and status are never accepted from the client
export const invoiceSchema = z.strictObject({
  client: z.strictObject({
    name: text(120).min(1),
    email: z.email().max(254).optional(),
    address: text(300).optional(),
    vatId: text(20).optional(),
  }),
  currency: z.enum(["EUR", "USD"]).default("EUR"),
  dueDate: z.iso.date(),
  items: z.array(item).min(1).max(50),
  notes: text(500).optional(),
});

export const statusSchema = z.strictObject({
  status: z.enum(["sent", "paid"]),
});