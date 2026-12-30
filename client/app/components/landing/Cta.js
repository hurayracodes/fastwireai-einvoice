import Link from "next/link";

export default function Cta() {
  return (
    <section className="my-16 rounded-4xl bg-[#04052e] px-6 py-14 text-center text-white">
      <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
        Test your first invoices <span className="text-[#dcc99f]">before you switch to production.</span>
      </h2>
      <Link href="/signup" className="mt-8 inline-block rounded-full bg-[#efeae0] px-8 py-4 font-semibold text-[#04052e]">Start Free ↗</Link>
    </section>
  );
}
