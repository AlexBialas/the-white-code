"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { number: "01", label: "Services", href: "#services" },
  { number: "02", label: "Solutions", href: "#solutions" },
  { number: "03", label: "Projects", href: "#projects" },
  { number: "04", label: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#10100f]/90 backdrop-blur-2xl">
      <nav
        className="relative mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:px-12"
        aria-label="Main navigation"
      >
        {/* BRAND */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="THE WHITE CODE homepage"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-[#c8b99a]/50 text-lg font-light tracking-[-0.1em] text-[#c8b99a] transition-all duration-500 group-hover:border-[#c8b99a] group-hover:bg-[#c8b99a]/10">
            W
          </span>

          <span className="flex flex-col gap-1">
            <span className="text-[15px] font-semibold tracking-[0.16em] text-white">
              THE WHITE CODE
            </span>

            <span className="text-[8px] font-medium tracking-[0.34em] text-white/40">
              TECHNOLOGY STUDIO
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex xl:gap-10">
          {navigation.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="group flex items-center gap-2 py-3"
            >
              <span className="text-[9px] font-medium tracking-wide text-[#c8b99a]/60 transition-colors duration-300 group-hover:text-[#c8b99a]">
                {item.number}
              </span>

              <span className="relative text-[12px] font-medium tracking-[0.08em] text-white/60 transition-colors duration-300 group-hover:text-white">
                {item.label}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#c8b99a] transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden items-center gap-7 lg:flex">
          {/* LANGUAGE SELECTOR */}
          <div
            className="flex items-center gap-3 text-[10px] font-medium tracking-[0.12em]"
            aria-label="Language selection"
          >
            <span className="cursor-pointer text-[#c8b99a]">EN</span>

            <span className="h-3 w-px bg-white/15" />

            <span className="cursor-pointer text-white/35 transition-colors hover:text-white">
              DE
            </span>

            <span className="cursor-pointer text-white/35 transition-colors hover:text-white">
              PL
            </span>
          </div>

          {/* CONTACT CTA */}
          <Link
            href="#contact"
            className="group flex items-center gap-5 border border-[#c8b99a]/40 px-5 py-3 transition-all duration-300 hover:border-[#c8b99a] hover:bg-[#c8b99a]/10"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#c8b99a]">
              Let&apos;s Talk
            </span>

            <span className="text-sm text-[#c8b99a] transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span
            className={`h-px w-6 bg-[#c8b99a] transition-all duration-300 ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />

          <span
            className={`h-px w-6 bg-[#c8b99a] transition-all duration-300 ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-white/[0.08] bg-[#10100f] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-6">
          {navigation.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-4 border-b border-white/[0.07] py-5"
            >
              <span className="text-[10px] text-[#c8b99a]">{item.number}</span>

              <span className="text-sm tracking-wide text-white/80">
                {item.label}
              </span>
            </Link>
          ))}

          <div className="flex items-center justify-between pt-6">
            <div className="flex items-center gap-4 text-[10px] tracking-widest">
              <span className="text-[#c8b99a]">EN</span>
              <span className="text-white/40">DE</span>
              <span className="text-white/40">PL</span>
            </div>

            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c8b99a]"
            >
              Let&apos;s Talk →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
