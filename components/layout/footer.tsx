import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0a] px-6 pb-8 pt-16 text-[#f4f3ef] md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr]">
          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-[#c8b99a]/60 text-lg font-light text-[#c8b99a]">
                W
              </span>

              <span>
                <span className="block text-sm tracking-[0.22em]">
                  THE WHITE CODE
                </span>

                <span className="mt-1 block text-[9px] tracking-[0.3em] text-white/40">
                  TECHNOLOGY STUDIO
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-7 text-white/45">
              Independent technology studio creating digital products,
              intelligent systems and meaningful business solutions.
            </p>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#c8b99a]">
              Navigation
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#c8b99a]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONNECT */}
          <div>
            <h3 className="mb-6 text-[10px] uppercase tracking-[0.25em] text-[#c8b99a]">
              Connect
            </h3>

            <a
              href="https://www.linkedin.com/in/a-bialas-full-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/55 transition-colors hover:text-[#c8b99a]"
            >
              LinkedIn ↗
            </a>

            <p className="mt-6 text-sm leading-7 text-white/40">
              Working with businesses
              <br />
              across Germany and Europe.
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col justify-between gap-4 pt-7 text-[10px] uppercase tracking-[0.18em] text-white/30 sm:flex-row">
          <span>© 2026 THE WHITE CODE</span>

          <span>Independent Technology Studio</span>

          <Link href="#" className="transition-colors hover:text-[#c8b99a]">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
