"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  ["How it works", "#how"],
  ["Deadlines", "#deadlines"],
  ["Pricing", "#pricing"],
  ["FAQ", "#faq"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="text-lg font-bold">Fastwire<span className="text-[#ac074c]">AI</span></Link>
        <nav className="hidden gap-7 text-sm font-semibold md:flex">
          {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </nav>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <Link href="/login">Log in</Link>
          <Link href="/signup" className="rounded-full bg-[#ac074c] px-4 py-2 text-white">Start Free</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="cursor-pointer text-xl md:hidden">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid gap-1 px-4 pb-4 font-semibold md:hidden">
          {links.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2">{name}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
