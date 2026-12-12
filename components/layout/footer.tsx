import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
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
              Independent Technology Studio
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
                    {link.label}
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
            LinkedIn
            <span className="text-[#a99570]">↗</span>
          </a>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <span className="text-[9px] uppercase tracking-[0.16em] text-white/35">
            © 2026 THE WHITE CODE · BY ALEKSANDRA BIAŁAS
          </span>

          <span className="text-[9px] uppercase tracking-[0.16em] text-white/35">
            Germany · Europe
          </span>

          <Link
            href="#"
            className="w-fit text-[9px] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-[#c8b99a]"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
