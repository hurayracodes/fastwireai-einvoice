"use client";

import { ArrowRight } from "lucide-react";

export function FlowButton({
  text = "Book a Demo ↗",
  href = "mailto:demo@example.com?subject=fastwireAI%20demo",
}) {
  return (
    <a
      href={href}
      className="
        group relative flex items-center gap-1 overflow-hidden
        rounded-full
        border-[1.5px] border-[#333333]/40
        bg-transparent
        px-7 py-4
        text-sm font-semibold text-[#111111]
        cursor-pointer
        transition-all duration-[600ms]
        ease-[cubic-bezier(0.23,1,0.32,1)]
        hover:border-transparent
        hover:text-white        active:scale-[0.95]
      "
    >
      {/* Left Arrow */}
      <ArrowRight
        className="
          absolute left-[-25%] z-[9]
          h-4 w-4 stroke-[#111111]
          fill-none
          group-hover:left-4
          group-hover:stroke-white
          transition-all duration-[800ms]
          ease-[cubic-bezier(0.34,1.56,0.64,1)]
        "
      />

      {/* Button Text */}
      <span
        className="
          relative z-[1] -translate-x-3
          group-hover:translate-x-3
          transition-all duration-[800ms] ease-out
        "
      >
        {text}
      </span>

      {/* Expanding Circle */}
      <span
        className="
          absolute left-1/2 top-1/2
          h-4 w-4
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[#04052e]
          opacity-0
          group-hover:h-[220px]
          group-hover:w-[220px]
          group-hover:opacity-100
          transition-all duration-[800ms]
          ease-[cubic-bezier(0.19,1,0.22,1)]
        "
      />

      {/* Right Arrow */}
      <ArrowRight
        className="
          absolute right-4 z-[9]
          h-4 w-4 stroke-[#111111]
          fill-none
          group-hover:right-[-25%]
          group-hover:stroke-white
          transition-all duration-[800ms]
          ease-[cubic-bezier(0.34,1.56,0.64,1)]
        "
      />
    </a>
  );
}
