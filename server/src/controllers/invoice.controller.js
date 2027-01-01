import mongoose from "mongoose";
import Invoice from "../models/invoice.model.js";
import User from "../models/user.model.js";
import { calculateTotals } from "../services/invoiceTotals.js";

const FREE_LIMIT = 5;
const notFound = (res) => res.status(404).json({ message: "Invoice not found" });

// Every lookup includes ownerId, so one user can never reach another user's invoice
const ownFilter = (req) =>
  mongoose.isValidObjectId(req.params.id) ? { _id: req.params.id, ownerId: req.user._id } : null;

// Takes the next invoice number and enforces the free plan limit on the server
async function reserveNumber(user) {
  const month = new Date().toISOString().slice(0, 7);

  await User.updateOne(
    { _id: user._id, usageMonth: mongoose.trusted({ $ne: month }) },
    { usageMonth: month, usageCount: 0 }
  );

  const filter = { _id: user._id };
  if (user.plan === "starter") filter.usageCount = mongoose.trusted({ $lt: FREE_LIMIT });

  const updated = await User.findOneAndUpdate(
    filter,
    { $inc: { usageCount: 1, invoiceSeq: 1 } },
    { returnDocument: "after" }
  ).select("+invoiceSeq");

  return updated ? `INV-${String(updated.invoiceSeq).padStart(4, "0")}` : null;
}

export async function createInvoice(req, res) {
  const number = await reserveNumber(req.user);
  if (!number) {
    return res.status(403).json({ message: "Free plan limit reached (5 invoices per month)" });
  }

  const invoice = await Invoice.create({
    ...req.body,
    ...calculateTotals(req.body.items),
    ownerId: req.user._id,
    number,
  });
  res.status(201).json({ invoice });
}

export async function listInvoices(req, res) {
  const invoices = await Invoice.find({ ownerId: req.user._id }).sort({ createdAt: -1 }).limit(100);
  res.json({ invoices });
}

export async function getInvoice(req, res) {
  const filter = ownFilter(req);
  const invoice = filter && (await Invoice.findOne(filter));
  return invoice ? res.json({ invoice }) : notFound(res);
}

// Only drafts can be edited
export async function updateInvoice(req, res) {
  const filter = ownFilter(req);
  const invoice =
    filter &&
    (await Invoice.findOneAndUpdate(
      { ...filter, status: "draft" },
      { ...req.body, ...calculateTotals(req.body.items) },
      { returnDocument: "after", runValidators: true }
    ));
  return invoice ? res.json({ invoice }) : notFound(res);
}

export async function updateStatus(req, res) {
  const filter = ownFilter(req);
  const from = req.body.status === "sent" ? "draft" : "sent";
  const invoice =
    filter &&
    (await Invoice.findOneAndUpdate(
      { ...filter, status: from },
      { status: req.body.status },
      { returnDocument: "after" }
    ));
  return invoice ? res.json({ invoice }) : notFound(res);
}

export async function deleteInvoice(req, res) {
  const filter = ownFilter(req);
  const invoice = filter && (await Invoice.findOneAndDelete({ ...filter, status: "draft" }));
  return invoice ? res.json({ message: "Deleted" }) : notFound(res);
}