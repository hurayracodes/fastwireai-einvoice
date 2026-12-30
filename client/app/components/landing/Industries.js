import SectionTitle from "./SectionTitle";

const industries = [
  ["Healthcare and Clinics", "Invoice consultations, treatments and supplier services."],
  ["Jewellery and Gold", "Itemise pieces, weights and making charges clearly."],
  ["Construction and Contracting", "Bill by stage, labour and materials."],
  ["Professional Services", "Turn consulting hours into invoices in seconds."],
  ["Retail and E-commerce", "Keep product lines and VAT organized."],
  ["Agencies and Studios", "Manage several clients from one account."],
];

export default function Industries() {
  return (
    <section className="py-16">
      <SectionTitle title="E-Invoicing for Every" highlight="European Industry" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map(([name, text]) => (
          <article key={name} className="rounded-3xl bg-white/70 p-6 shadow-lg shadow-slate-400/10 transition hover:-translate-y-1">
            <h3 className="font-bold">{name}</h3>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
