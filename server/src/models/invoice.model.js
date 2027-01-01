import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  { description: String, quantity: Number, unitPriceCents: Number, vatRate: Number, netCents: Number },
  { _id: false }
);

const invoiceSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    number: { type: String, required: true },
    client: {
      name: { type: String, required: true },
      email: String,
      address: String,
      vatId: String,
    },
    currency: { type: String, enum: ["EUR", "USD"], default: "EUR" },
    issueDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    items: [itemSchema],
    subtotalCents: Number,
    vatCents: Number,
    totalCents: Number,
    status: { type: String, enum: ["draft", "sent", "paid"], default: "draft" },
    notes: String,
  },
  { timestamps: true }
);

invoiceSchema.index({ ownerId: 1, number: 1 }, { unique: true });
invoiceSchema.index({ ownerId: 1, createdAt: -1 });

export default mongoose.model("Invoice", invoiceSchema);