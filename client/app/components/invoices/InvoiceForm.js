"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createInvoice, money } from "../../lib/invoices";
import Alert from "../ui/Alert";

const field = "h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-base font-normal outline-none focus:border-[#ac074c] focus:ring-4 focus:ring-[#ac074c]/15";
const card = "grid gap-4 rounded-2xl border border-slate-200 bg-white p-5";

const emptyItem = (key) => ({ key, description: "", quantity: "1", price: "", vatRate: "19" });

function Field({ label, className = "", ...props }) {
  return (
    <label className={`grid gap-1 text-sm font-semibold ${className}`}>
      {label}
      <input {...props} className={field} />
    </label>
  );
}

export default function InvoiceForm() {
  const router = useRouter();
  const [items, setItems] = useState([emptyItem(0)]);
  const [currency, setCurrency] = useState("EUR");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (key, name, value) =>
    setItems((list) => list.map((item) => (item.key === key ? { ...item, [name]: value } : item)));

  const lines = items.map((item) => ({
    description: item.description.trim(),
    quantity: Number(item.quantity),
    unitPriceCents: Math.round(Number(item.price) * 100),
    vatRate: Number(item.vatRate),
  }));

  // Preview only. The server calculates the real totals.
  const netByRate = {};
  lines.forEach((l) => (netByRate[l.vatRate] = (netByRate[l.vatRate] || 0) + Math.round(l.quantity * l.unitPriceCents)));
  const subtotal = Object.values(netByRate).reduce((a, b) => a + b, 0);
  const vat = Object.entries(netByRate).reduce((a, [rate, net]) => a + Math.round((net * rate) / 100), 0);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));

    const client = { name: form.name };
    for (const key of ["email", "address", "vatId"]) if (form[key].trim()) client[key] = form[key].trim();

    setError("");
    setBusy(true);
    try {
      await createInvoice({ client, currency, dueDate: form.dueDate, items: lines });
      router.push("/dashboard");
    } catch (err) {
      if (err.status === 401) return router.replace("/login");
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="px-4 py-8 text-[#04052e]">
      <form onSubmit={handleSubmit} className="mx-auto grid max-w-3xl gap-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">New invoice</h1>
          <Link href="/dashboard" className="text-sm font-semibold">← Back</Link>
        </div>

        <fieldset className={`${card} sm:grid-cols-2`}>
          <Field label="Client name" name="name" maxLength={120} required />
          <Field label="Client email (optional)" name="email" type="email" />
          <Field label="Address (optional)" name="address" maxLength={300} />
          <Field label="VAT ID (optional)" name="vatId" maxLength={20} />
          <Field label="Due date" name="dueDate" type="date" required />
          <label className="grid gap-1 text-sm font-semibold">
            Currency
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={field}>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </label>
        </fieldset>

        <div className={card}>
          {items.map((item) => (
            <div key={item.key} className="grid grid-cols-3 gap-3 border-b border-slate-100 pb-4 sm:grid-cols-[1fr_80px_120px_80px_40px] sm:items-end">
              <Field className="col-span-3 sm:col-span-1" label="Description" maxLength={200} required value={item.description} onChange={(e) => change(item.key, "description", e.target.value)} />
              <Field label="Qty" type="number" min="0.001" step="any" required value={item.quantity} onChange={(e) => change(item.key, "quantity", e.target.value)} />
              <Field label="Unit price" type="number" min="0" step="0.01" required value={item.price} onChange={(e) => change(item.key, "price", e.target.value)} />
              <Field label="VAT %" type="number" min="0" max="30" step="any" required value={item.vatRate} onChange={(e) => change(item.key, "vatRate", e.target.value)} />
              <button type="button" aria-label="Remove line" disabled={items.length === 1} onClick={() => setItems(items.filter((i) => i.key !== item.key))}
                className="col-span-3 h-11 cursor-pointer text-slate-500 disabled:opacity-30 sm:col-span-1">✕</button>
            </div>
          ))}
          {items.length < 50 && (
            <button type="button" onClick={() => setItems([...items, emptyItem(items[items.length - 1].key + 1)])}
              className="cursor-pointer justify-self-start text-sm font-semibold text-[#ac074c]">+ Add line</button>
          )}
          <dl className="grid grid-cols-2 gap-1 justify-self-end text-right text-sm">
            <dt>Subtotal</dt><dd>{money(subtotal, currency)}</dd>
            <dt>VAT</dt><dd>{money(vat, currency)}</dd>
            <dt className="text-lg font-bold">Total</dt><dd className="text-lg font-bold">{money(subtotal + vat, currency)}</dd>
          </dl>
        </div>

        <Alert>{error}</Alert>
        <button disabled={busy} className="h-13 cursor-pointer rounded-full bg-[#ac074c] font-semibold text-white disabled:opacity-60">
          {busy ? "Saving…" : "Save draft"}
        </button>
      </form>
    </div>
  );
}