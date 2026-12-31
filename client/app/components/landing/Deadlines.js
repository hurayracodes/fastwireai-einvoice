import SectionTitle from "./SectionTitle";
import SpotlightCard from "../ui/SpotlightCard";

// Verify these dates with official government sources before going live
const countries = [
  [
    "Belgium",
    "Live since 1 January 2026",
    "All B2B businesses send and receive e-invoices.",
  ],
  [
    "Germany",
    "2027 and 2028",
    "Issuing from 1 January 2027 above €800k turnover, from 2028 for all.",
  ],
  [
    "France",
    "2026 and 2027",
    "Large and mid-sized firms issue from 1 September 2026, SMEs from 1 September 2027.",
  ],
  [
    "Poland",
    "Phased through 2027",
    "KSeF issuing started February and April 2026. Smallest sellers follow 1 January 2027.",
  ],
  [
    "Spain",
    "2027 and 2028",
    "From 6 October 2027 above €8M turnover, from 6 October 2028 for all.",
  ],
  [
    "EU cross-border",
    "1 July 2030",
    "ViDA: structured e-invoices for B2B trade between EU countries.",
  ],
];

export default function Deadlines() {
  return (
    <section id="deadlines" className="scroll-mt-20 py-16">
      <SectionTitle
        title="E-Invoicing Deadlines:"
        highlight="Where Does Your Business Sit?"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map(([name, date, text]) => (
          <SpotlightCard key={name}>
            <h3 className="font-bold">{name}</h3>
            <p className="mt-2 text-xl font-bold text-[#ac074c]">{date}</p>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </SpotlightCard>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">
        General information, not legal or tax advice. Rules and dates can
        change.
      </p>
    </section>
  );
}
