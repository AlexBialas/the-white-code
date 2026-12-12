const contactAreas = [
  {
    number: "01",
    title: "Software Development",
  },
  {
    number: "02",
    title: "Automation & Integration",
  },
  {
    number: "03",
    title: "Business Intelligence & Security",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#10100f] px-6 py-28 text-[#f4f3ef] md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#c8b99a]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-10 bg-[#c8b99a]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#c8b99a]">
            Start a conversation
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <p className="mb-6 text-sm text-white/50">
              Have a project in mind?
            </p>

            <h2 className="max-w-4xl text-5xl font-light leading-[1.08] tracking-tight md:text-7xl">
              Let&apos;s build
              <br />
              something
              <span className="font-serif italic text-[#c8b99a]">
                {" "}meaningful.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/55">
              Whether you need a digital product, smarter business processes
              or a data-driven solution, let&apos;s explore what technology
              can do for your business.
            </p>

            <a
              href="https://www.linkedin.com/in/a-bialas-full-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-5 border border-[#c8b99a]/60 px-7 py-4 text-sm transition-all duration-300 hover:bg-[#c8b99a] hover:text-[#10100f]"
            >
              Discuss your project

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="border-t border-white/15 pt-8 lg:border-t-0 lg:pt-0">
            <p className="mb-8 text-xs uppercase tracking-[0.25em] text-white/40">
              What we can help with
            </p>

            <div>
              {contactAreas.map((area) => (
                <div
                  key={area.number}
                  className="flex items-center gap-5 border-t border-white/10 py-6 last:border-b"
                >
                  <span className="text-xs text-[#c8b99a]">
                    {area.number}
                  </span>

                  <span className="text-sm text-white/75">
                    {area.title}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-6 text-white/35">
              Independent technology studio.
              <br />
              Working with businesses across Europe.
            </p>
          </div>
        </div>

        <div className="mt-28 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.25em] text-white/35 sm:flex-row">
          <span>THE WHITE CODE</span>
          <span>Good ideas deserve great technology.</span>
        </div>
      </div>
    </section>
  );
}