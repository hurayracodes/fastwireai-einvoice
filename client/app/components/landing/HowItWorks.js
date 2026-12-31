"use client";

import { useState } from "react";
import SectionTitle from "./SectionTitle";

const accents = [["Ruby", "#ac074c"], ["Teal", "#0891a8"], ["Olive", "#a39105"]];

// Moves the hover light to the mouse position
function followPointer(e) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

function Card({ number, label, title, text, dark, className = "", children }) {
  return (
    <article onPointerMove={followPointer} className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none sm:p-7 ${dark ? "border-[#04052e] bg-[#04052e] text-white" : "border-slate-200 bg-white/80"} ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(360px_circle_at_var(--x,50%)_var(--y,50%),rgba(172,7,76,0.18),transparent_68%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <p className={`flex items-center gap-2 font-mono text-xs font-semibold ${dark ? "text-sky-300" : "text-[#ac074c]"}`}>
        <span className={`rounded-md px-2 py-1.5 ${dark ? "bg-white/10" : "bg-[#ac074c]/10"}`}>{number}</span>
        {label}
      </p>
      <h3 className="mt-4 text-xl font-bold leading-snug sm:text-2xl">{title}</h3>
      <p className={`mt-2 text-sm leading-6 sm:text-base ${dark ? "text-slate-300" : "text-slate-600"}`}>{text}</p>
      <div className="mt-auto pt-5">{children}</div>
    </article>
  );
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2 text-xs font-semibold">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1.5">{item}</li>
      ))}
    </ul>
  );
}

function Line({ name, value, strong }) {
  return (
    <p className={`flex justify-between gap-3 py-1.5 ${strong ? "mt-2 border-t border-dashed border-slate-300 pt-3 text-xl font-bold text-[#ac074c]" : "text-sm text-slate-600"}`}>
      <span>{name}</span>
      <span>{value}</span>
    </p>
  );
}

export default function HowItWorks() {
  const [accent, setAccent] = useState(accents[0]);

  return (
    <section id="how" className="scroll-mt-20 py-16">
      <SectionTitle title="How" highlight="fastwireAI Works" text="From one sentence to a tracked invoice. Product preview: these features are coming soon." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <Card number="01" label="Quick entry" title="Describe your work once, or load a saved template" text="Write a short line the way you say it and AI drafts the invoice." className="border-t-4 border-t-[#ac074c] lg:col-span-7">
          <div className="rounded-xl bg-slate-100 p-3 sm:p-4">
            <p className="rounded-3xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs sm:text-sm">✦ 10 hrs UX review at €150/hr for Acme</p>
            <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              {["Qty: 10 hrs", "Rate: €150/hr", "Client: Acme"].map((chip) => (
                <li key={chip} className="rounded-full border border-slate-200 bg-white px-3 py-1">{chip}</li>
              ))}
            </ul>
          </div>
        </Card>

        <Card number="02" label="Auto-calculate" title="Totals and VAT fill themselves" text="Line items, VAT, due date and currency are worked out for you." className="lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <Line name="UX review (10 hrs)" value="€1,500.00" />
            <Line name="VAT (19%, example)" value="€285.00" />
            <Line name="Payment terms" value="Net 30" />
            <Line name="Total due" value="€1,785.00" strong />
          </div>
        </Card>

        <Card dark number="03" label="Brand style" title="Make it yours" text="Save your business profile and choose an accent colour once." className="lg:col-span-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="flex justify-between rounded-lg border-t-4 bg-white px-3 py-2 font-mono text-xs text-[#04052e]" style={{ borderTopColor: accent[1] }}>
              <span>INV-0412</span>
              <span style={{ color: accent[1] }}>{accent[0]}</span>
            </p>
            <div className="mt-3 flex items-center justify-end gap-2 text-xs text-slate-300">
              <span className="mr-auto">Try accent:</span>
              {accents.map((item) => (
                <button key={item[0]} type="button" aria-label={item[0]} aria-pressed={accent === item} onClick={() => setAccent(item)}
                  className={`size-7 cursor-pointer rounded-full border-2 ${accent === item ? "border-white" : "border-transparent"}`}
                  style={{ background: item[1] }} />
              ))}
            </div>
          </div>
        </Card>

        <Card number="04" label="Share and export" title="Send a PDF or a share link" text="Download a print-ready PDF or send your client a secure link." className="lg:col-span-5">
          <div className="rounded-xl bg-slate-100 p-3">
            <p className="truncate rounded-lg border border-slate-200 bg-white px-3 py-3 font-mono text-xs">your-domain.com/invoice/0412</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <li>📄 PDF export</li>
              <li>🔗 Share link</li>
              <li>✉️ Email to client</li>
            </ul>
          </div>
        </Card>

        <Card number="05" label="Track" title="Know what is paid" text="See each invoice status on your dashboard." className="border-[#ac074c]/20 bg-[#fbe9f0]! md:col-span-2 lg:col-span-3">
          <ul className="grid gap-2 text-sm">
            {[["INV-0412", "Paid"], ["INV-0413", "Sent"], ["INV-0414", "Draft"]].map(([id, status]) => (
              <li key={id} className="flex justify-between rounded-lg bg-white px-3 py-2">
                <span className="font-mono text-xs">{id}</span>
                <span className="font-semibold text-[#ac074c]">{status}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card number="06" label="EU formats" title="Built for European e-invoicing rules" text="Planned structured formats for the countries where demand is growing." className="lg:col-span-7">
          <Tags items={["Germany: XRechnung, ZUGFeRD", "France: Factur-X", "Belgium: Peppol", "Poland: KSeF", "Italy: SDI"]} />
        </Card>

        <Card number="07" label="VAT tools" title="Fewer VAT mistakes" text="Check EU VAT numbers and handle cross-border cases." className="lg:col-span-5">
          <Tags items={["VAT ID check (VIES)", "Reverse charge", "EUR and USD"]} />
        </Card>

        <Card number="08" label="Get paid" title="Reminders and cash-flow insights" text="Follow up on late invoices and see what money is coming in." className="lg:col-span-6">
          <Tags items={["Payment reminders", "Overdue alerts", "Cash-flow view"]} />
        </Card>

        <Card number="09" label="Grow" title="Clients, brands and teams" text="Reuse client details and manage more than one business from one account." className="lg:col-span-6">
          <Tags items={["Saved clients", "Multiple profiles", "Team seats", "Accounting integrations", "API access"]} />
        </Card>
      </div>
    </section>
  );
}