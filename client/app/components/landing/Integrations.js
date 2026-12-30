import SectionTitle from "./SectionTitle";

const tools = ["Xero", "QuickBooks", "Zoho Books", "Sage"];

export default function Integrations() {
  return (
    <section className="py-16">
      <SectionTitle title="Works With Your" highlight="Accounting Software" text="Planned integrations. Keep the tools your team already knows." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tools.map((name) => (
          <div key={name} className="rounded-3xl bg-white/70 p-6 text-center shadow-lg shadow-slate-400/10">
            <p className="text-lg font-bold">{name}</p>
            <p className="mt-2 text-xs font-semibold text-[#80683f]">Coming soon</p>
          </div>
        ))}
      </div>
    </section>
  );
}
