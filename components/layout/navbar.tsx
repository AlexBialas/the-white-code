"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";

const navigation = [
  { number: "01", key: "services", href: "#services" },
  { number: "02", key: "projects", href: "#projects" },
  { number: "03", key: "contact", href: "#contact" },
];

const languages = ["en", "de", "pl"] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#10100f]/95 backdrop-blur-2xl">
      <nav
        className="relative mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[88px] sm:px-6 lg:px-12"
        aria-label="Main navigation"
      >
        {/* BRAND */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2 sm:gap-3"
          aria-label="THE WHITE CODE homepage"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#c8b99a]/60 text-base font-light tracking-[-0.1em] text-[#c8b99a] transition-all duration-500 group-hover:border-[#c8b99a] group-hover:bg-[#c8b99a]/10 sm:h-10 sm:w-10 sm:text-lg">
            W
          </span>

          <span className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold tracking-[0.12em] text-white sm:text-[15px] sm:tracking-[0.16em]">
              THE WHITE CODE
            </span>

            <span className="text-[7px] font-medium tracking-[0.2em] text-white/50 sm:text-[8px] sm:tracking-[0.34em]">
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
              <span className="text-[9px] font-medium tracking-wide text-[#c8b99a]/70 transition-colors duration-300 group-hover:text-[#c8b99a]">
                {item.number}
              </span>

              <span className="relative text-[12px] font-medium tracking-[0.08em] text-white/75 transition-colors duration-300 group-hover:text-white">
                {t(item.key)}

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#c8b99a] transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
          ))}
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div className="hidden items-center gap-7 lg:flex">
          {/* LANGUAGE SELECTOR */}
          <div
            className="flex items-center rounded-sm border border-[#c8b99a] bg-[#e8dcc5] p-1 shadow-[0_0_14px_rgba(200,185,154,0.2)]"
            aria-label="Language selection"
          >
            {languages.map((language) => (
              <Link
                key={language}
                href={pathname}
                locale={language}
                aria-label={`Switch language to ${language.toUpperCase()}`}
                aria-current={locale === language ? "page" : undefined}
                className={`min-w-[36px] px-2 py-2 text-center text-[10px] font-bold tracking-[0.12em] transition-all duration-300 ${
                  locale === language
                    ? "bg-[#b49a6a] text-[#191917] shadow-sm"
                    : "text-[#191917] hover:bg-[#d4c2a3] hover:text-[#10100f]"
                }`}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* CONTACT CTA */}
          <Link
            href="#contact"
            className="group flex items-center gap-5 border border-[#c8b99a]/50 px-5 py-3 transition-all duration-300 hover:border-[#c8b99a] hover:bg-[#c8b99a]/10"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors group-hover:text-[#c8b99a]">
              {t("contact")}
            </span>

            <span className="text-sm text-[#c8b99a] transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* MOBILE RIGHT SIDE */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          {/* ALWAYS VISIBLE LANGUAGE SELECTOR */}
          <div
            className="flex items-center gap-1 rounded-sm border border-[#c8b99a] bg-[#e8dcc5] p-1 shadow-[0_0_14px_rgba(200,185,154,0.2)]"
            aria-label="Language selection"
          >
            {languages.map((language) => (
              <Link
                key={language}
                href={pathname}
                locale={language}
                aria-label={`Switch language to ${language.toUpperCase()}`}
                aria-current={locale === language ? "page" : undefined}
                className={`flex h-8 min-w-[27px] items-center justify-center px-1 text-[9px] font-bold tracking-wide transition-all duration-300 ${
                  locale === language
                    ? "bg-[#b49a6a] text-[#191917] shadow-sm"
                    : "text-[#191917] hover:bg-[#d4c2a3] hover:text-[#10100f]"
                }`}
              >
                {language.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-8 shrink-0 flex-col items-center justify-center gap-[6px]"
            aria-label={menuOpen ? t("close") : t("menu")}
            aria-expanded={menuOpen}
          >
            <span
              className={`h-px w-5 bg-[#c8b99a] transition-all duration-300 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />

            <span
              className={`h-px w-5 bg-[#c8b99a] transition-all duration-300 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden border-t border-white/[0.08] bg-[#10100f] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[360px] opacity-100" : "max-h-0 opacity-0"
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
                {t(item.key)}
              </span>
            </Link>
          ))}

          <div className="flex items-center justify-end pt-6">
            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c8b99a]"
            >
              {t("contact")} →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
