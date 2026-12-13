"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "HR Access Management",
    category: "HR TECH / APPLICATION",
    status: "IN DEVELOPMENT",
    description:
      "A modern HR platform concept bringing employee onboarding, access management and business workflows into one structured environment.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    type: "hr",
  },
  {
    number: "02",
    name: "Lampka Beauty",
    category: "BRAND EXPERIENCE / E-COMMERCE",
    status: "CONCEPT",
    description:
      "A refined digital experience for a beauty brand, combining a distinctive visual identity with a clear and intuitive customer journey.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    type: "beauty",
  },
  {
    number: "03",
    name: "Andzia Wedding",
    category: "DIGITAL EXPERIENCE",
    status: "IN DEVELOPMENT",
    description:
      "A personalized wedding website concept with an editorial visual direction, interactive invitations and thoughtful event details.",
    technologies: ["Next.js", "Framer Motion", "TypeScript"],
    type: "wedding",
  },
];

function BrowserFrame({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#deddd7] bg-white shadow-[0_25px_70px_rgba(25,25,23,0.10)]">
      <div className="flex h-11 items-center justify-between border-b border-[#eae9e4] bg-[#fafaf8] px-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#d7d5ce]" />
          <span className="h-2 w-2 rounded-full bg-[#d7d5ce]" />
          <span className="h-2 w-2 rounded-full bg-[#d7d5ce]" />
        </div>

        <div className="rounded-md bg-white px-8 py-1 text-[8px] text-[#aaa9a1]">
          {label}
        </div>

        <span className="text-[9px] text-[#aaa9a1]">↗</span>
      </div>

      {children}
    </div>
  );
}

function ProjectPreview({ type }: { type: string }) {
  if (type === "hr") {
    return (
      <BrowserFrame label="hr-management.app">
        <div className="grid min-h-[330px] grid-cols-[105px_1fr] sm:min-h-[440px] sm:grid-cols-[155px_1fr]">
          <aside className="border-r border-[#eeede8] bg-[#fafaf8] p-4 sm:p-6">
            <div className="mb-9 text-sm font-bold tracking-tight text-[#252720]">
              PEOPLE<span className="text-[#a99570]">.</span>
            </div>

            <div className="space-y-5">
              {["Overview", "Employees", "Onboarding", "Access"].map(
                (item, index) => (
                  <div
                    key={item}
                    className={`text-[9px] sm:text-[11px] ${
                      index === 0
                        ? "font-semibold text-[#252720]"
                        : "text-[#aaa9a1]"
                    }`}
                  >
                    {item}
                  </div>
                )
              )}
            </div>

            <div className="mt-16 border-t border-[#e9e8e2] pt-5">
              <span className="text-[8px] text-[#aaa9a1]">WORKSPACE</span>
              <p className="mt-2 text-[9px] text-[#77766e]">Administration</p>
            </div>
          </aside>

          <div className="p-4 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[8px] uppercase tracking-wider text-[#aaa9a1]">
                  Workspace / Overview
                </span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#252720] sm:text-2xl">
                  People overview
                </h3>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e8e2] text-[10px]">
                AB
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["Employees", "Onboarding", "Access"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[#eeede8] p-3 sm:p-4"
                >
                  <span className="text-[8px] text-[#aaa9a1]">{item}</span>
                  <div className="mt-3 h-2 w-12 rounded bg-[#deddd7]" />
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg border border-[#eeede8] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#34342e]">
                  Workflow overview
                </span>
                <span className="text-[8px] text-[#aaa9a1]">
                  CONCEPT PREVIEW
                </span>
              </div>

              <div className="mt-7 space-y-4">
                {[
                  "Employee onboarding",
                  "Access management",
                  "HR processes",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-b border-[#f0efe9] pb-3 last:border-0"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#f0efe8] text-[9px] text-[#8b795b]">
                      0{index + 1}
                    </span>
                    <span className="text-[9px] text-[#66655e] sm:text-[11px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    );
  }

  if (type === "beauty") {
    return (
      <BrowserFrame label="lampka-beauty.com">
        <div className="relative flex min-h-[330px] flex-col overflow-hidden bg-[#eeeae4] sm:min-h-[440px]">
          <div className="flex items-center justify-between border-b border-[#dcd7ce] px-5 py-4 sm:px-8">
            <span className="font-serif text-lg tracking-tight text-[#494139]">
              lampka.
            </span>

            <div className="hidden gap-7 text-[8px] uppercase tracking-wider text-[#776e63] sm:flex">
              <span>About</span>
              <span>Services</span>
              <span>Contact</span>
            </div>

            <span className="text-[8px] uppercase tracking-wider text-[#776e63]">
              Menu
            </span>
          </div>

          <div className="grid flex-1 items-center gap-4 p-6 sm:grid-cols-[1fr_0.8fr] sm:p-10">
            <div className="relative z-10 py-5">
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#958475]">
                Beauty is personal
              </span>

              <h3 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.06em] text-[#55463c] sm:text-7xl">
                Your beauty.
                <br />
                <span className="italic">Your moment.</span>
              </h3>

              <p className="mt-6 max-w-xs text-[10px] leading-6 text-[#82766a]">
                A thoughtful digital experience for a modern beauty brand.
              </p>

              <div className="mt-7 inline-flex border-b border-[#958475] pb-2 text-[8px] uppercase tracking-[0.2em] text-[#66574b]">
                Discover more ↗
              </div>
            </div>

            <div className="relative hidden h-[280px] overflow-hidden rounded-t-full bg-[#d6c6b7] sm:block">
              <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50" />
              <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eeeae4]/60" />
              <span className="absolute bottom-8 left-0 right-0 text-center font-serif text-3xl italic text-[#66574b]">
                lampka.
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>
    );
  }

  return (
    <BrowserFrame label="andzia-wedding.com">
      <div className="flex min-h-[330px] flex-col bg-[#f4f0e9] sm:min-h-[440px]">
        <div className="flex items-center justify-between border-b border-[#e3ddd2] px-5 py-4 sm:px-8">
          <span className="font-serif text-sm tracking-wider text-[#554a40]">
            A & S
          </span>

          <span className="text-[8px] uppercase tracking-[0.2em] text-[#8d806e]">
            Our wedding
          </span>

          <span className="text-[8px] uppercase tracking-wider text-[#8d806e]">
            Menu
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-12 text-center">
          <div className="absolute inset-5 border border-[#c7b9a5]/50 sm:inset-8" />

          <div className="relative z-10">
            <span className="font-serif text-sm italic text-[#a99570]">
              Together with love
            </span>

            <h3 className="mt-5 font-serif text-6xl tracking-[-0.07em] text-[#51463c] sm:text-8xl">
              A <span className="italic text-[#a99570]">&</span> S
            </h3>

            <div className="mx-auto mt-6 h-px w-14 bg-[#a99570]" />

            <p className="mt-6 text-[8px] uppercase tracking-[0.3em] text-[#8d806e]">
              03 September 2027
            </p>

            <p className="mt-8 font-serif text-sm italic text-[#8d806e]">
              We can&apos;t wait to celebrate with you.
            </p>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex];

  const previous = () => {
    setActiveIndex((current) =>
      current === 0 ? projects.length - 1 : current - 1
    );
  };

  const next = () => {
    setActiveIndex((current) =>
      current === projects.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section
      id="projects"
      className="bg-[#f4f3ef] px-6 py-24 text-[#191917] sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* HEADER */}
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end lg:mb-20">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8b795b]">
                Portfolio / 2026—2027
              </span>
            </div>

            <h2 className="text-[clamp(3.2rem,7vw,7rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
              Selected
              <br />
              <span className="font-normal text-[#a99570]">projects.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77736a]">
            Digital experiences and software concepts exploring the intersection
            of technology, design and business.
          </p>
        </div>

        {/* PROJECT PRESENTATION */}
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:gap-16">
          {/* PREVIEW */}
          <div className="min-w-0">
            <div key={project.type} className="animate-[fadeIn_0.4s_ease-out]">
              <ProjectPreview type={project.type} />
            </div>
          </div>

          {/* PROJECT DETAILS */}
          <div>
            <div className="flex items-center justify-between border-b border-[#191917]/15 pb-5">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#a99570]">
                PROJECT {project.number}
              </span>

              <span className="rounded-full border border-[#a99570]/40 px-3 py-1.5 text-[8px] font-semibold tracking-wider text-[#8b795b]">
                {project.status}
              </span>
            </div>

            <div className="py-8">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99958b]">
                {project.category}
              </span>

              <h3 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-5xl">
                {project.name}
              </h3>

              <p className="mt-6 text-sm leading-7 text-[#77736a]">
                {project.description}
              </p>
            </div>

            <div className="border-t border-[#191917]/15 pt-6">
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#99958b]">
                Technology
              </span>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-[#deddd7] bg-white px-3 py-2 text-[9px] text-[#66655e]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="mt-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {projects.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show project ${item.number}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-10 bg-[#a99570]"
                        : "w-4 bg-[#d7d5ce] hover:bg-[#a99570]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d7d5ce] text-lg transition-all hover:border-[#191917] hover:bg-[#191917] hover:text-white"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#191917] bg-[#191917] text-lg text-white transition-all hover:bg-[#a99570] hover:border-[#a99570]"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
