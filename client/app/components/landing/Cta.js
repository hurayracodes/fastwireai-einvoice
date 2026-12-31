import Link from "next/link";
import GlyphMound from "../ui/GlyphMound";
import { FlowButton } from "../ui/flow-button";

export default function Cta() {
  return (
    <section className="my-16 overflow-hidden rounded-4xl px-5 py-14 text-center text-white sm:px-8">
      <div className="mx-auto mt-8 max-w-[440px]">
        <GlyphMound
          phrase="Test your first invoices before you switch to production."
          highlightFrom={4}
          placeholder=""
          height={290}
        />
      </div>
      <div className="mx-auto mt-8 max-w-45 text-lg font-semibold text-white/80">
      <FlowButton text="Sign Up for Free" href="/signup" />
      </div>
    </section>
  );
}
