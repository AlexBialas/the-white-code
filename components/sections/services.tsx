import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Websites",
    description:
      "Professional websites that make your business stand out and turn visitors into customers.",
    examples: "Business websites · Landing pages · E-commerce · Portfolios",
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Custom-built applications and digital platforms designed around the way your business works.",
    examples:
      "Custom applications · Internal systems · Client portals · Business platforms",
  },
  {
    number: "03",
    title: "Automation & Integration",
    description:
      "Connected systems and automated workflows that reduce manual work and save valuable time.",
    examples:
      "Process automation · API integration · System connections · Workflow optimization",
  },
  {
    number: "04",
    title: "Data & Security",
    description:
      "Clear business insights and security-focused solutions that help protect your digital operations.",
    examples:
      "Business dashboards · Data analytics · Identity & Access Management · Application Security",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#f4f3ef] px-6 py-24 text-[#191917] sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* SECTION INTRO */}
        <div className="grid gap-8 border-b border-[#191917]/15 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-16">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b795b]">
                What we do
              </span>
            </div>

            <h2 className="max-w-3xl text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.065em]">
              Digital solutions.
              <br />
              <span className="font-serif font-normal italic text-[#a99570]">
                Built for your business.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-sm leading-8 text-[#69675f] sm:text-base">
              From your first business website to custom applications and
              connected systems. We turn your ideas and business challenges into
              practical digital solutions.
            </p>
          </div>
        </div>

        {/* SERVICES LIST */}
        <div>
          {services.map((service) => (
            <Link
              key={service.number}
              href="#contact"
              className="group grid gap-5 border-b border-[#191917]/15 py-9 transition-colors duration-300 hover:bg-white/40 sm:py-11 lg:grid-cols-[90px_1fr_1fr_60px] lg:items-center lg:gap-8 lg:py-12"
            >
              {/* NUMBER */}
              <span className="text-[11px] font-medium tracking-[0.15em] text-[#a99570]">
                {service.number}
              </span>

              {/* TITLE */}
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.045em] transition-colors duration-300 group-hover:text-[#a99570] sm:text-3xl lg:text-4xl">
                  {service.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#8b795b] sm:text-sm">
                  {service.examples}
                </p>
              </div>

              {/* DESCRIPTION */}
              <p className="max-w-lg text-sm leading-7 text-[#77736a]">
                {service.description}
              </p>

              {/* ARROW */}
              <span className="flex h-11 w-11 items-center justify-center border border-[#191917]/20 text-lg text-[#191917] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#a99570] group-hover:bg-[#a99570] group-hover:text-white">
                ↗
              </span>
            </Link>
          ))}
        </div>

        {/* CONTACT CTA */}
        <div className="mt-16 grid gap-8 border-t border-[#191917]/15 pt-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a99570]">
              Have a project in mind?
            </span>

            <h3 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-[-0.05em] sm:text-4xl">
              Let&apos;s find the right solution for your business.
            </h3>
          </div>

          <div className="flex items-center lg:justify-start">
            <Link
              href="#contact"
              className="group inline-flex min-h-[60px] w-full max-w-md items-center justify-between gap-8 border border-[#191917] bg-[#191917] px-7 py-4 text-white transition-all duration-300 hover:border-[#a99570] hover:bg-[#a99570]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                Book a consultation
              </span>

              <span className="text-xl text-[#c8b99a] transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* SECTION FOOTNOTE */}
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-[#191917]/10 pt-5 sm:flex-row sm:items-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#77736a]">
            THE WHITE CODE
          </span>

          <span className="text-[9px] uppercase tracking-[0.15em] text-[#99958b]">
            Independent Technology Studio · Germany
          </span>
        </div>
      </div>
    </section>
  );
}
