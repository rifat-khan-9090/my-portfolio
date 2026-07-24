import React from "react";
import { ArrowUpRight, SunMedium } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Tools", href: "#tools" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <a
          href="#home"
          className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/40 bg-violet-500/10 text-sm font-bold tracking-[0.25em] text-white shadow-lg shadow-violet-500/10"
        >
          VM
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/75 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
            aria-label="Theme"
          >
            <SunMedium className="h-4 w-4" />
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
          >
            Let’s Talk <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}