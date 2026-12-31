"use client";

// Based on the SpotlightCard idea from PrequelUI Animate (MIT)
export default function SpotlightCard({ children, className = "" }) {
  function handleMove(e) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  return (
    <article
      onPointerMove={handleMove}
      className={`group relative overflow-hidden rounded-2xl bg-slate-200 p-[2px] shadow-lg shadow-slate-400/10 transition hover:-translate-y-1 motion-reduce:transform-none ${className}`}
    >
      {/* Light that travels around the border */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2 animate-spin bg-[conic-gradient(transparent_0deg,transparent_280deg,#ac074c_345deg,transparent_360deg)] [animation-duration:4s] motion-reduce:hidden"
      />
      <div className="relative isolate h-full overflow-hidden rounded-[14px] bg-white p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgba(172,7,76,0.16),transparent_68%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {children}
      </div>
    </article>
  );
}