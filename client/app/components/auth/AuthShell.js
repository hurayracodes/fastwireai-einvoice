import Link from "next/link";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_5%_100%,#d5e8fa_0%,transparent_45%),radial-gradient(ellipse_at_100%_0%,#ccecf8_0%,transparent_42%),radial-gradient(ellipse_at_50%_100%,#f0dcf5_0%,transparent_40%),linear-gradient(180deg,#d9effb_0%,#f3f5fa_35%,#f8f9fc_62%,#f0def7_86%,#cbd5f8_100%)] p-4 text-slate-900 scheme-light">
      <div className="grid w-full max-w-md items-center gap-14 lg:max-w-5xl lg:grid-cols-[1fr_440px]">
        <aside className="hidden lg:block">
          <strong>fastwireAI E-Invoice System</strong>
          <h2 className="my-5 text-4xl font-bold leading-tight tracking-tight">
            Describe the work.<br />Get the invoice.
          </h2>
          <p className="ml-auto max-w-sm rounded-2xl rounded-br-sm bg-slate-950 px-5 py-3 text-sm text-white">
            “10 hours of consulting for Acme Corp at $120/hour, due in 30 days”
          </p>
          <div className="mt-4 max-w-md rounded-2xl bg-white/80 p-6 shadow-xl shadow-slate-400/20">
            <p className="text-xs text-slate-500">Example invoice · Acme Corp</p>
            <p className="mt-2 flex justify-between text-sm"><span>Consulting, 10 h × $120</span><span>$1,200.00</span></p>
            <p className="mt-4 flex justify-between text-lg font-bold"><span>Total (before tax)</span><span>$1,200.00</span></p>
          </div>
        </aside>

        <section className="rounded-3xl bg-white/40 px-5 py-8 shadow-xl shadow-slate-400/15 backdrop-blur-2xl sm:px-8">
          <Link href="/" className="mb-6 block text-center font-bold lg:hidden">
            fastwireAI E-Invoice System
          </Link>
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          </header>
          {children}
          {footer && (
            <p className="mt-6 text-center text-sm text-slate-600 [&_a]:font-semibold [&_a]:text-slate-900">{footer}</p>
          )}
        </section>
      </div>
    </main>
  );
}
