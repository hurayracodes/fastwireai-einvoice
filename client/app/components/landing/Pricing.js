import Link from "next/link";
import SectionTitle from "./SectionTitle";

const plans = [
  ["Starter", "Free", "Freelancers and solo founders", ["Up to 5 invoices a month", "1 business profile", "USD and EUR"]],
  ["Professional", "$15", "Growing small businesses", ["Unlimited invoices", "AI generation", "Branded templates", "Dashboard analytics"]],
  ["Business", "$39", "Agencies and multi-client teams", ["Multiple business profiles", "Team seats", "Priority support", "Advanced reporting"]],
  ["Enterprise", "Custom", "High-volume organizations", ["API access", "Custom integrations", "SLA", "Dedicated onboarding"]],
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-16">
      <SectionTitle title="Simple" highlight="Pricing" text="Planned plans. Some features are coming soon." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map(([name, price, who, features]) => (
          <article key={name} className="flex flex-col rounded-3xl bg-white/70 p-6 shadow-lg shadow-slate-400/10">
            <h3 className="font-bold">{name}</h3>
            <p className="mt-3 text-3xl font-bold">
              {price}
              {price.startsWith("$") && <span className="text-sm font-normal text-slate-500"> / month</span>}
            </p>
            <p className="mt-1 text-sm text-slate-600">{who}</p>
            <ul className="my-5 grid gap-2 text-sm">
              {features.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            {name === "Starter" && (
              <Link href="/signup" className="mt-auto rounded-full bg-[#04052e] py-3 text-center text-sm font-semibold text-white">Start Free</Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
