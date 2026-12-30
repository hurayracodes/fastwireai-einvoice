
import Link from "next/link";
import GlyphMoundVoiceInput from "../../components/ui/glyph-mound-voice-input";

export default function Cta() {
  return (
    <section className="my-16 overflow-hidden rounded-4xl bg-[#04052e] px-5 py-14 text-center text-white sm:px-8">

      <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
        Test your first invoices{" "}
        <span className="text-[#ff65a5]">
          before you switch to production.
        </span>
      </h2>

      <div className="mx-auto mt-8 max-w-[440px]">
        <GlyphMoundVoiceInput
    phrase="Your invoices are ready. Start managing your business smarter."
    autoPlay={true}
    height={150}
  />
      </div>

      <Link
        href="/signup"
        className="mt-8 inline-block rounded-full bg-[#efeae0] px-8 py-4 font-semibold text-[#04052e] transition-all duration-300 hover:scale-105 hover:bg-white"
      >
        Start Free ↗
      </Link>

    </section>
  );
}
