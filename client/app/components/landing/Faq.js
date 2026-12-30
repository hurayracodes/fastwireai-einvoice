"use client";

import { useState } from "react";
import SectionTitle from "./SectionTitle";

const faqs = [
  ["What is an e-invoice?", "An invoice in a structured digital format that software can read. A PDF on its own usually does not count."],
  ["Who is fastwireAI for?", "Freelancers, consultants and small businesses, mainly in Europe."],
  ["Is there a free plan?", "Yes. Starter is free with up to 5 invoices a month."],
  ["Which currencies are supported?", "EUR and USD."],
  ["Can other users see my invoices?", "No. Each account is designed to access only its own data."],
];

export default function Faq() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 py-16">
      <SectionTitle title="Frequently Asked" highlight="Questions" />
      <div className="grid gap-3">
        {faqs.map(([question, answer], i) => {
          const isOpen = open === i;
          return (
            <div key={question} className="rounded-2xl bg-white/80 shadow-md shadow-slate-400/10">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-semibold">
                {question}
                <span className={`text-2xl text-[#80683f] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              <div inert={!isOpen} className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm text-slate-600">{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
