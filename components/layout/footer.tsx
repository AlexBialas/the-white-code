import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const footerLinks = [
  { key: "services", href: "#services" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-[#191917] px-6 py-10 text-[#f4f3ef] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        {/* MAIN FOOTER */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          {/* BRAND */}
          <Link href="/" className="group inline-flex w-fit flex-col">
            <span className="text-[17px] font-medium tracking-[0.2em]">
              THE WHITE CODE
              <span className="text-[#a99570]">.</span>
            </span>

            <span className="mt-1 text-[8px] uppercase tracking-[0.3em] text-white/40">
              {t("description")}
            </span>
          </Link>

          {/* NAVIGATION */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-white/55 transition-colors duration-300 hover:text-[#c8b99a]"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/a-bialas-full-stack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-xs text-white/55 transition-colors duration-300 hover:text-[#c8b99a]"
          >
            {t("linkedin")}
            <span className="text-[#a99570]">↗</span>
          </a>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <span className="text-[9px] uppercase tracking-[0.16em] text-white/35">
            © 2026 {t("copyright")}
          </span>

          <span className="text-[9px] uppercase tracking-[0.16em] text-white/35">
            {t("location")}
          </span>

          <Link
            href="#"
            className="w-fit text-[9px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-[#c8b99a]"
          >
            {t("backToTop")} ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
