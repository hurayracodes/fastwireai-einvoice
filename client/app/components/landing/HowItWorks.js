"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";

const steps = [
  ["Describe your work", "Type it the way you say it, for example: 10 hours of consulting at €120 an hour, due in 30 days."],
  ["Validate the invoice", "Required fields, VAT details and totals are checked before anything is sent."],
  ["Review and fix", "See what is missing in plain language, correct it and check again."],
  ["Send and track", "Send the invoice and follow its status from your dashboard."],
];

export default function HowItWorks() {
  const cards = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      cards.current.forEach((card, i) => {
        if (card && card.getBoundingClientRect().top <= window.innerHeight * 0.5) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="how" className="scroll-mt-20 py-16">
      <SectionTitle title="How" highlight="fastwireAI Works" text="Four steps from a sentence to a tracked invoice. Some steps are coming soon." />
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <ol className="sticky top-28 hidden h-fit gap-5 lg:grid">
          {steps.map(([title], i) => (
            <li key={title} className={`flex items-center gap-4 transition ${i === active ? "" : "opacity-40"}`}>
              <span className="text-4xl font-bold text-[#ac074c]">0{i + 1}</span>
              <span className="font-semibold">{title}</span>
            </li>
          ))}
        </ol>
        <div>
          {steps.map(([title, text], i) => (
            <article
              key={title}
              ref={(el) => { cards.current[i] = el; }}
              style={{ top: `${96 + i * 18}px` }}
              className="sticky mb-10 min-h-64 rounded-3xl border border-[#e2d8c3] bg-white p-7 shadow-xl shadow-slate-400/20 last:mb-0 sm:p-10"
            >
              <span className="text-3xl font-bold text-[#ac074c]">0{i + 1}</span>
              <h3 className="mt-4 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
