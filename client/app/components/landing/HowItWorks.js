
"use client";

import SectionTitle from "./SectionTitle";

const steps = [
  ["Describe your work", "Type it the way you say it, for example: 10 hours of consulting at €120 an hour, due in 30 days."],
  ["Validate the invoice", "Required fields, VAT details and totals are checked before anything is sent."],
  ["Review and fix", "See what is missing in plain language, correct it and check again."],
  ["Send and track", "Send the invoice and follow its status from your dashboard."],
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-16">
      <SectionTitle
        title="How"
        highlight="fastwireAI Works"
        text="Four steps from a sentence to a tracked invoice. Some steps are coming soon."
      />

      <ol className="relative mt-8">
        {steps.map(([title, text], i) => (
          <li
            key={title}
            style={{
              top: `${64 + i * 120}px`,
              zIndex: i + 1,
            }}
            className="sticky grid h-[320px] grid-cols-1 content-start gap-4 overflow-hidden border-t border-slate-300 bg-[#d9effb]/65 backdrop-blur-sm rounded-3xl pt-8 md:grid-cols-2 md:gap-8 md:pt-10"
          >
            <span
              aria-hidden="true"
              className="text-8xl font-medium leading-none tracking-tight text-[#04052e] sm:text-9xl lg:text-[12rem]"
            >
              0{i + 1}
            </span>

            <div>
              <h3 className="text-2xl font-semibold text-[#ac074c] sm:text-4xl">
                {title}
              </h3>

              <p className="mt-4 text-base leading-8 text-[#34386b] sm:text-lg">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
