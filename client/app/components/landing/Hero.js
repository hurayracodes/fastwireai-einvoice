const VIDEO_SRC = "/demo_video.mp4";
import Link from "next/link";
import { FlowButton } from "../../components/ui/flow-button";
import { ArrowRight } from "lucide-react";
// Change to your real email
const DEMO_LINK = "mailto:abuhurara.dev@gmail.com?subject=fastwireAI demo";

const checks = [
  ["Buyer VAT ID", "Valid"],
  ["Peppol ID", "Valid"],
  ["VAT rate", "Standard"],
  ["Buyer address", "Missing"],
];

// L-shaped frame with the top-left corner cut out (values from 0 to 1)
const SHAPE =
  "M.56,0 H.94 Q1,0 1,.06 V.94 Q1,1 .94,1 H.06 Q0,1 0,.94 V.58 Q0,.52 .06,.52 H.44 Q.5,.52 .5,.46 V.06 Q.5,0 .56,0 Z";

export default function Hero() {
  return (
    <section className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div className="text-center lg:text-left">
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          European <span className="whitespace-nowrap">E-Invoicing</span>{" "}
          Software That Works With the{" "}
          <span className="text-[#ac074c]">Tools You Already Use</span>
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          Describe your work in plain language and let AI draft the invoice.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold lg:justify-start">

 <Link
  href="/signup"
  className="inline-flex items-center gap-2 rounded-full bg-[#ac074c] px-7 py-4 text-white transition hover:bg-[#87063d]"
>
  Start Free
  <ArrowRight size={18} />
</Link>

  <FlowButton
    text="Book a Demo"
    href={DEMO_LINK}
  />

</div>
      </div>

      <div className="relative mx-auto aspect-10/11 w-full max-w-lg sm:aspect-square">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="hero-shape" clipPathUnits="objectBoundingBox">
            <path d={SHAPE} />
          </clipPath>
        </svg>

        <div
          className="absolute inset-0 bg-[linear-gradient(150deg,#27346b,#04052e)]"
          style={{ clipPath: "url(#hero-shape)" }}
        >
          {VIDEO_SRC ? (
            <video
              src={VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              className="size-full object-cover"
            />
          ) : (
            <p className="absolute bottom-6 right-6 text-2xl font-bold text-white/30">
              fastwireAI
            </p>
          )}
        </div>

        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d={SHAPE}
            fill="none"
            stroke="#cdbf9f"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="absolute left-0 top-0 flex h-[49%] w-[47%] flex-col justify-between rounded-2xl border border-[#e2d8c3] bg-white p-2.5 text-[10px] shadow-lg sm:p-4 sm:text-xs">
          <div>
            <p className="font-bold sm:text-sm">INV-0148</p>
            <p className="text-slate-500">EUR 4,825.00</p>
          </div>
          <ul className="grid gap-1 sm:gap-2">
            {checks.map(([name, status]) => (
              <li key={name} className="flex justify-between gap-1">
                <span>{name}</span>
                <span
                  className={
                    status === "Missing"
                      ? "font-semibold text-rose-700"
                      : "font-semibold text-emerald-700"
                  }
                >
                  {status}
                </span>
              </li>
            ))}
          </ul>
          <p className="rounded-lg bg-[#ac074c] px-2 py-1 text-center text-white">
            Preview · coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
