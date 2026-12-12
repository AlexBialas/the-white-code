import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "HR Analytics",
    description:
      "Understand your people, recruitment and workforce performance through meaningful data.",
    category: "PEOPLE & DATA",
    accent: "#b9a783",
    metrics: [
      { label: "Employees", value: "248" },
      { label: "Retention", value: "94.2%" },
      { label: "Open roles", value: "12" },
    ],
    bars: [35, 55, 42, 75, 58, 88, 68, 96],
  },
  {
    number: "02",
    title: "Quality Management",
    description:
      "Monitor quality, production performance and operational processes in one place.",
    category: "OPERATIONS",
    accent: "#7c927e",
    metrics: [
      { label: "Quality rate", value: "97.8%" },
      { label: "Processes", value: "24" },
      { label: "Open issues", value: "08" },
    ],
    bars: [75, 62, 82, 70, 91, 76, 96, 88],
  },
  {
    number: "03",
    title: "Business Intelligence",
    description:
      "Turn financial and business data into clear insights that support better decisions.",
    category: "BUSINESS PERFORMANCE",
    accent: "#a99570",
    metrics: [
      { label: "Revenue", value: "€184k" },
      { label: "Growth", value: "+18.4%" },
      { label: "Margin", value: "32.4%" },
    ],
    bars: [30, 45, 40, 65, 55, 78, 70, 95],
  },
];

function ProductPreview({
  solution,
}: {
  solution: (typeof solutions)[number];
}) {
  return (
    <div className="relative overflow-hidden border border-[#e5e2d9] bg-white p-5 shadow-[0_15px_50px_rgba(30,30,20,0.04)] transition-transform duration-500 group-hover:-translate-y-1 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: solution.accent }}
          />
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77736a]">
            {solution.category}
          </span>
        </div>

        <span className="text-[9px] text-[#aaa69b]">OVERVIEW / 2026</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {solution.metrics.map((metric) => (
          <div
            key={metric.label}
            className="border border-[#eeece6] bg-[#faf9f6] p-3"
          >
            <span className="block text-[8px] text-[#969187]">
              {metric.label}
            </span>
            <span className="mt-2 block text-base font-semibold tracking-tight text-[#25251f] sm:text-lg">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 border border-[#eeece6] p-4">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-[9px] font-medium text-[#55534c]">
            Performance overview
          </span>
          <span className="text-[8px] text-[#aaa69b]">LAST 8 PERIODS</span>
        </div>

        <div className="flex h-[90px] items-end gap-2">
          {solution.bars.map((height, index) => (
            <div
              key={index}
              className="flex-1 transition-all duration-500 group-hover:opacity-100"
              style={{
                height: `${height}%`,
                backgroundColor: solution.accent,
                opacity: 0.45 + index * 0.07,
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[8px] tracking-wide text-[#aaa69b]">
          THE WHITE CODE
        </span>
        <span className="text-[9px] text-[#77736a]">SAMPLE INTERFACE</span>
      </div>
    </div>
  );
}

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-[#f4f3ef] px-6 py-28 text-[#191917] lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8b795b]">
                Selected Solutions
              </span>
            </div>

            <h2 className="text-5xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Ideas into
              <br />
              <span className="font-normal text-[#99958b]">
                digital products.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77736a]">
            Digital tools and intelligent systems designed around the way modern
            businesses work.
          </p>
        </div>

        {/* SOLUTION CARDS */}
        <div className="grid gap-6 lg:grid-cols-3">
          {solutions.map((solution) => (
            <article key={solution.number} className="group flex flex-col">
              <ProductPreview solution={solution} />

              <div className="flex flex-1 flex-col pt-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.18em] text-[#a99570]">
                    {solution.number}
                  </span>

                  <span className="text-[9px] font-medium tracking-[0.15em] text-[#aaa69b]">
                    {solution.category}
                  </span>
                </div>

                <h3 className="text-2xl font-medium tracking-[-0.045em] transition-colors duration-300 group-hover:text-[#8b795b]">
                  {solution.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-[#77736a]">
                  {solution.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-6 inline-flex w-fit items-center gap-3 border-b border-[#191917]/20 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors hover:border-[#a99570] hover:text-[#8b795b]"
                >
                  Discuss a project
                  <span className="text-[#a99570] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM */}
        <div className="mt-24 flex flex-col justify-between gap-6 border-t border-[#191917]/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-lg font-medium tracking-tight sm:text-xl">
            Have a different challenge in mind?
          </p>

          <Link
            href="#contact"
            className="inline-flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#8b795b] hover:text-[#191917]"
          >
            Let&apos;s build something
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
