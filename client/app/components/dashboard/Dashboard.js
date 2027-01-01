"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiGet } from "../../lib/api";
import { getInvoices, setStatus, deleteInvoice, money } from "../../lib/invoices";
import Alert from "../ui/Alert";

const badge = { draft: "bg-slate-100 text-slate-700", sent: "bg-amber-100 text-amber-800", paid: "bg-emerald-100 text-emerald-800" };
const small = "cursor-pointer rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [invoices, setInvoices] = useState(null);
  const [error, setError] = useState("");

  const handle = useCallback(
    (err) => (err.status === 401 ? router.replace("/login") : setError(err.message)),
    [router]
  );

  const load = useCallback(async () => {
    const [me, list] = await Promise.all([apiGet("/me"), getInvoices()]);
    setUser(me.user);
    setInvoices(list.invoices);
  }, []);

  useEffect(() => {
    load().catch(handle);
  }, [load, handle]);

  async function run(action) {
    setError("");
    try {
      await action();
      await load();
    } catch (err) {
      handle(err);
    }
  }

  // Unpaid totals, kept separate for each currency
  const unpaid = {};
  (invoices || [])
    .filter((i) => i.status === "sent")
    .forEach((i) => (unpaid[i.currency] = (unpaid[i.currency] || 0) + i.totalCents));

  const stats = [
    ["Invoices", invoices?.length ?? "…"],
    ["Paid", invoices?.filter((i) => i.status === "paid").length ?? "…"],
    ["Awaiting payment", Object.entries(unpaid).map(([c, v]) => money(v, c)).join(" + ") || "0"],
  ];

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-[#04052e]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{user ? `Hello, ${user.name}` : "Loading…"}</h1>
          {user && <p className="text-sm text-slate-600">{user.plan} plan</p>}
        </div>
        <Link href="/dashboard/invoices/new" className="rounded-full bg-[#ac074c] px-5 py-3 text-sm font-semibold text-white">+ New invoice</Link>
      </div>

      <Alert>{error}</Alert>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([name, value]) => (
          <div key={name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{name}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white">
        {invoices?.length === 0 && <p className="p-6 text-center text-slate-500">No invoices yet.</p>}
        <ul className="divide-y divide-slate-100">
          {invoices?.map((inv) => (
            <li key={inv._id} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4">
              <div className="min-w-40 flex-1">
                <p className="font-semibold">{inv.client.name}</p>
                <p className="text-xs text-slate-500">{inv.number} · due {inv.dueDate.slice(0, 10)}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[inv.status]}`}>{inv.status}</span>
              <span className="font-bold">{money(inv.totalCents, inv.currency)}</span>
              <div className="flex gap-2">
                {inv.status === "draft" && (
                  <>
                    <button type="button" className={small} onClick={() => run(() => setStatus(inv._id, "sent"))}>Mark sent</button>
                    <button type="button" className={small} onClick={() => window.confirm("Delete this draft?") && run(() => deleteInvoice(inv._id))}>Delete</button>
                  </>
                )}
                {inv.status === "sent" && (
                  <button type="button" className={small} onClick={() => run(() => setStatus(inv._id, "paid"))}>Mark paid</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}