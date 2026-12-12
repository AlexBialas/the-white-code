import Link from "next/link";

function ProjectBrowser({ type }: { type: "hr" | "beauty" | "wedding" }) {
  if (type === "hr") {
    return (
      <div className="relative overflow-hidden border border-white/10 bg-[#171714] p-4 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
            HR Management System
          </span>
          <span className="text-[9px] text-[#c8b99a]">DASHBOARD</span>
        </div>

        <div className="flex min-h-[245px] border border-white/10 bg-[#20201c]">
          <aside className="hidden w-[28%] border-r border-white/10 p-4 sm:block">
            <div className="mb-8 text-xs font-semibold tracking-widest text-white">
              HR<span className="text-[#c8b99a]">.</span>
            </div>

            {["Overview", "Employees", "Onboarding", "Access"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`mb-4 text-[9px] ${
                    index === 0 ? "text-[#c8b99a]" : "text-white/35"
                  }`}
                >
                  {item}
                </div>
              )
            )}
          </aside>

          <div className="flex-1 p-4 sm:p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <span className="text-[8px] text-white/40">WELCOME BACK</span>
                <p className="mt-1 text-sm font-medium text-white">
                  People overview
                </p>
              </div>
              <div className="h-7 w-7 rounded-full bg-[#c8b99a]/30" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                ["Employees", "248"],
                ["Onboarding", "08"],
                ["Pending", "12"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-white/10 bg-white/[0.03] p-2"
                >
                  <span className="text-[7px] text-white/40">{label}</span>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 border border-white/10 p-3">
              <span className="text-[8px] text-white/40">Recent activity</span>

              {[
                "New employee added",
                "Access request submitted",
                "Onboarding completed",
              ].map((item, index) => (
                <div
                  key={item}
                  className="mt-3 flex items-center justify-between border-b border-white/[0.06] pb-2 last:border-0"
                >
                  <span className="text-[8px] text-white/65">{item}</span>
                  <span className="text-[7px] text-[#c8b99a]">
                    {index === 0 ? "NEW" : index === 1 ? "PENDING" : "DONE"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "beauty") {
    return (
      <div className="relative flex min-h-[245px] flex-col justify-between overflow-hidden bg-[#e8dfd7] p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#78685d]">
            Beauty / Digital Experience
          </span>
          <span className="text-[9px] text-[#78685d]">01 — 2026</span>
        </div>

        <div className="relative z-10 py-8">
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#78685d]">
            Your beauty. Your moment.
          </span>

          <h3 className="mt-3 font-serif text-5xl tracking-[-0.06em] text-[#40352e] sm:text-6xl">
            LAMPKA
            <br />
            <span className="italic">beauty.</span>
          </h3>

          <div className="mt-6 inline-flex border-b border-[#78685d]/50 pb-2 text-[9px] uppercase tracking-[0.2em] text-[#78685d]">
            Discover the experience →
          </div>
        </div>

        <div className="absolute -bottom-16 -right-10 h-64 w-64 rounded-full border border-[#78685d]/20" />
        <div className="absolute -bottom-8 -right-2 h-48 w-48 rounded-full border border-[#78685d]/20" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[245px] flex-col justify-between overflow-hidden border border-[#e5e0d7] bg-[#faf8f3] p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="text-[9px] uppercase tracking-[0.22em] text-[#8b795b]">
          Wedding / Digital Experience
        </span>
        <span className="text-[9px] text-[#aaa69b]">02 — 2027</span>
      </div>

      <div className="relative z-10 py-7 text-center">
        <span className="font-serif text-xs italic text-[#a99570]">
          Together with love
        </span>

        <h3 className="mt-3 font-serif text-5xl tracking-[-0.06em] text-[#423c35]">
          A <span className="italic text-[#a99570]">&</span> S
        </h3>

        <div className="mx-auto mt-5 h-px w-16 bg-[#a99570]/60" />

        <p className="mt-4 text-[9px] uppercase tracking-[0.25em] text-[#8b795b]">
          03 September 2027
        </p>
      </div>

      <div className="text-center text-[8px] uppercase tracking-[0.25em] text-[#aaa69b]">
        An invitation to remember
      </div>
    </div>
  );
}

const projects = [
  {
    number: "01",
    name: "HR Access Management",
    category: "HR TECH / WEB APPLICATION",
    description:
      "A business-focused system concept for employee onboarding, access management and structured HR workflows.",
    technologies: ["Next.js", "TypeScript", "Access Management"],
    type: "hr" as const,
    featured: true,
  },
  {
    number: "02",
    name: "Lampka Beauty",
    category: "WEB DESIGN / DEVELOPMENT",
    description:
      "A refined digital experience for a beauty brand, combining visual identity with modern web development.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    type: "beauty" as const,
    featured: false,
  },
  {
    number: "03",
    name: "Andzia Wedding",
    category: "INTERACTIVE WEB EXPERIENCE",
    description:
      "An editorial-style wedding website with an interactive invitation experience and personalized details.",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    type: "wedding" as const,
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#faf9f6] px-6 py-28 text-[#191917] lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8b795b]">
                Selected Work
              </span>
            </div>

            <h2 className="text-5xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Ideas made
              <br />
              <span className="font-normal text-[#99958b]">into reality.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77736a]">
            A selection of digital experiences, applications and product
            concepts built with purpose.
          </p>
        </div>

        {/* PROJECTS */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`group ${project.featured ? "lg:col-span-2" : ""}`}
            >
              <div
                className={`relative overflow-hidden ${
                  project.featured
                    ? "lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10"
                    : ""
                }`}
              >
                <div className="overflow-hidden">
                  <div className="transition-transform duration-700 group-hover:scale-[1.015]">
                    <ProjectBrowser type={project.type} />
                  </div>
                </div>

                <div className={`pt-6 ${project.featured ? "lg:py-8" : ""}`}>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.18em] text-[#a99570]">
                      {project.number}
                    </span>

                    <span className="text-[9px] font-medium tracking-[0.14em] text-[#99958b]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-[-0.045em] sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#77736a]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#e5e2d9] px-3 py-2 text-[9px] text-[#77736a]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-[#191917]/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-lg font-medium tracking-tight sm:text-xl">
            Have a project in mind?
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8b795b]"
          >
            Let&apos;s work together
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
