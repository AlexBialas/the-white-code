import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We start by understanding your business, your goals and the problem you want to solve.",
    detail: "UNDERSTAND THE NEED",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "We define the right solution, agree on the scope and establish a clear plan for the project.",
    detail: "DEFINE THE DIRECTION",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We design, build and refine your digital solution with a focus on quality and usability.",
    detail: "BUILD THE SOLUTION",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "We test the result, prepare the launch and deliver a solution ready to use.",
    detail: "LAUNCH WITH CONFIDENCE",
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-[#191917] px-6 py-24 text-[#f4f3ef] sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* HEADER */}
        <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-16">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#c0ad88]">
                How we work
              </span>
            </div>

            <h2 className="max-w-3xl text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.065em]">
              Clear process.
              <br />
              <span className="font-serif font-normal italic text-[#a99570]">
                Meaningful results.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#aaa69b] sm:text-base lg:justify-self-end">
            Good digital products start with a clear understanding of your
            needs. From the first conversation to the final delivery, every step
            has a purpose.
          </p>
        </div>

        {/* PROCESS */}
        <div>
          {steps.map((step) => (
            <div
              key={step.number}
              className="grid gap-5 border-b border-white/15 py-9 sm:py-11 lg:grid-cols-[90px_1fr_1fr] lg:items-center lg:gap-8 lg:py-12"
            >
              {/* NUMBER */}
              <span className="text-[11px] font-medium tracking-[0.15em] text-[#a99570]">
                {step.number}
              </span>

              {/* TITLE */}
              <div>
                <h3 className="text-3xl font-medium tracking-[-0.05em] transition-colors duration-300 hover:text-[#c0ad88] sm:text-4xl lg:text-5xl">
                  {step.title}
                </h3>

                <span className="mt-3 block text-[9px] font-semibold tracking-[0.18em] text-[#a99570]">
                  {step.detail}
                </span>
              </div>

              {/* DESCRIPTION */}
              <p className="max-w-lg text-sm leading-7 text-[#aaa69b]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a99570]">
              Ready to get started?
            </span>

            <h3 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-[-0.05em] sm:text-4xl">
              Let&apos;s talk about your next project.
            </h3>
          </div>

          <div className="flex lg:justify-start">
            <Link
              href="#contact"
              className="group inline-flex min-h-[60px] w-full max-w-md items-center justify-between gap-8 border border-[#f4f3ef] bg-[#f4f3ef] px-7 py-4 text-[#191917] transition-all duration-300 hover:border-[#a99570] hover:bg-[#a99570]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                Book a consultation
              </span>

              <span className="text-xl text-[#8b795b] transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* FOOTNOTE */}
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#aaa69b]">
            THE WHITE CODE
          </span>

          <span className="text-[9px] uppercase tracking-[0.15em] text-[#77736a]">
            From idea to implementation
          </span>
        </div>
      </div>
    </section>
  );
}
