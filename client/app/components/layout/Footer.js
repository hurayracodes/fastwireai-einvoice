import Link from "next/link";

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-10">
      <style>{`@keyframes footer-scroll { to { transform: translateX(-50%); } }`}</style>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 pb-8 text-sm sm:flex-row">
        <p>© 2026 fastwireAI</p>
        <nav className="flex gap-6 font-semibold">
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <Link href="/login">Log in</Link>
        </nav>
      </div>
      <div aria-hidden="true" className="flex w-max animate-[footer-scroll_25s_linear_infinite] whitespace-nowrap py-4 text-6xl font-bold text-[#04052e]/15 motion-reduce:animate-none sm:text-8xl">
        {[0, 1].map((half) => (
          <span key={half}>{"FastwireAI • ".repeat(5)}</span>
        ))}
      </div>
    </footer>
  );
}
