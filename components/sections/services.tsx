import Link from "next/link";

const services = [
  {
    number: "01",
    label: "SOFTWARE ENGINEERING",
    title: "Software Development",
    description:
      "Custom digital products and business applications engineered around your processes, requirements and long-term goals.",
    capabilities: [
      "Full-Stack Development",
      "Custom Web Applications",
      "Backend & API Development",
    ],
    theme: "light",
  },
  {
    number: "02",
    label: "SMART OPERATIONS",
    title: "Automation & Integration",
    description:
      "Connected systems and intelligent workflows that eliminate repetitive tasks and make business operations more efficient.",
    capabilities: [
      "Business Process Automation",
      "API & System Integration",
      "Workflow Optimization",
    ],
    theme: "dark",
  },
  {
    number: "03",
    label: "DATA & ANALYTICS",
    title: "Business Intelligence",
    description:
      "Custom dashboards and reporting solutions that transform complex business data into clear, actionable insights.",
    capabilities: [
      "Business & KPI Dashboards",
      "HR & Operations Analytics",
      "Financial Reporting",
    ],
    theme: "featured",
  },
  {
    number: "04",
    label: "DIGITAL PROTECTION",
    title: "Cybersecurity",
    description:
      "Security-focused solutions designed to strengthen digital identities, protect applications and improve access governance.",
    capabilities: [
      "Identity & Access Management",
      "Application Security",
      "Governance, Risk & Compliance",
    ],
    theme: "light",
  },
];

function VisualFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative mt-8 h-[220px] overflow-hidden border border-[#191917]/10 bg-[#eae9e3] p-4 sm:h-[230px]">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#77736a]">
          {label}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a99570]" />
          <span className="text-[8px] text-[#77736a]">PREVIEW</span>
        </span>
      </div>
      {children}
    </div>
  );
}

function SoftwarePreview() {
  return (
    <VisualFrame label="Application interface">
      <div className="flex h-[158px] overflow-hidden border border-black/10 bg-white shadow-sm">
        <div className="flex w-[27%] flex-col gap-3 bg-[#191917] p-3">
          <div className="mb-2 h-3 w-16 bg-white/80" />
          <div className="h-1.5 w-full bg-white/25" />
          <div className="h-1.5 w-4/5 bg-[#c8b99a]" />
          <div className="h-1.5 w-full bg-white/25" />
          <div className="h-1.5 w-3/4 bg-white/25" />
          <div className="mt-auto h-5 w-full border border-white/15" />
        </div>

        <div className="flex flex-1 flex-col p-3">
          <div className="flex items-center justify-between">
            <div className="h-2 w-20 bg-[#191917]/80" />
            <div className="h-5 w-5 rounded-full bg-[#c8b99a]/60" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="border border-black/10 p-2">
                <div className="h-1 w-8 bg-black/20" />
                <div className="mt-2 h-3 w-10 bg-[#191917]/80" />
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-1 gap-2">
            <div className="flex flex-1 items-end gap-1 border border-black/10 p-2">
              {[35, 60, 45, 80, 55, 90, 68].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 bg-[#a99570]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="w-1/3 border border-black/10 p-2">
              <div className="h-1 w-full bg-black/20" />
              <div className="mt-3 h-1 w-3/4 bg-black/10" />
              <div className="mt-2 h-1 w-full bg-black/10" />
            </div>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

function AutomationPreview() {
  const nodes = [
    { label: "CRM", detail: "Customer data" },
    { label: "API", detail: "Data exchange" },
    { label: "FLOW", detail: "Automation" },
    { label: "DB", detail: "Database" },
  ];

  return (
    <VisualFrame label="Connected business systems">
      <div className="flex h-[158px] flex-col justify-center">
        <div className="grid grid-cols-4 items-center gap-2">
          {nodes.map((node, index) => (
            <div key={node.label} className="relative min-w-0">
              <div className="flex h-[76px] flex-col items-center justify-center border border-[#a99570]/50 bg-white px-1 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#a99570]">
                <span className="text-sm font-semibold tracking-tight text-[#191917]">
                  {node.label}
                </span>
                <span className="mt-2 text-center text-[7px] text-[#77736a]">
                  {node.detail}
                </span>
              </div>

              {index < nodes.length - 1 && (
                <span className="absolute -right-3 top-1/2 z-10 -translate-y-1/2 text-sm text-[#a99570]">
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-3">
          <span className="text-[8px] uppercase tracking-[0.14em] text-[#77736a]">
            Automated workflow
          </span>
          <span className="flex items-center gap-1.5 text-[8px] font-semibold text-[#617c62]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#617c62]" />
            FLOW CONNECTED
          </span>
        </div>
      </div>
    </VisualFrame>
  );
}

function DashboardPreview() {
  return (
    <div className="mt-8 overflow-hidden border border-white/10 bg-[#171714] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="block text-[8px] uppercase tracking-[0.18em] text-white/40">
            Business overview
          </span>
          <span className="mt-1 block text-sm font-medium text-white">
            Performance dashboard
          </span>
        </div>

        <span className="border border-white/10 px-2 py-1 text-[8px] text-white/50">
          SAMPLE DATA
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Revenue", value: "€84.2k", change: "+12.8%" },
          { label: "Growth", value: "18.4%", change: "+4.2%" },
          { label: "Efficiency", value: "94.8%", change: "+2.1%" },
        ].map((item) => (
          <div
            key={item.label}
            className="border border-white/[0.08] bg-white/[0.03] p-2.5"
          >
            <span className="block text-[8px] text-white/40">{item.label}</span>
            <span className="mt-2 block text-sm font-semibold text-white">
              {item.value}
            </span>
            <span className="mt-1 block text-[8px] text-[#c8b99a]">
              {item.change}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 border border-white/[0.08] bg-white/[0.02] p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[8px] text-white/50">Performance overview</span>
          <span className="text-[8px] text-[#c8b99a]">LAST 6 MONTHS</span>
        </div>

        <div className="flex h-[62px] items-end gap-2">
          {[32, 48, 40, 65, 53, 78, 60, 88, 72, 96, 78, 100].map(
            (height, index) => (
              <div
                key={index}
                className="flex-1 bg-[#c8b99a]/70 transition-all duration-300 hover:bg-[#e3d3b3]"
                style={{ height: `${height}%` }}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

function SecurityPreview() {
  const permissions = [
    { name: "Administrator", access: "Full access", status: "Active" },
    { name: "Finance team", access: "Limited", status: "Active" },
    { name: "External user", access: "Restricted", status: "Review" },
  ];

  return (
    <VisualFrame label="Identity & access management">
      <div className="h-[158px] border border-black/10 bg-white p-3">
        <div className="mb-3 flex items-center justify-between border-b border-black/10 pb-3">
          <div>
            <span className="block text-[8px] text-[#77736a]">
              SECURITY OVERVIEW
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#191917]">
              Access control
            </span>
          </div>

          <div className="flex h-8 w-8 items-center justify-center border border-[#a99570]/40 bg-[#f4f3ef] text-sm text-[#8b795b]">
            ◈
          </div>
        </div>

        <div className="mb-3 grid grid-cols-2 gap-2">
          <div className="bg-[#f4f3ef] p-2">
            <span className="block text-[7px] text-[#77736a]">
              MFA PROTECTION
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#191917]">
              Enabled
            </span>
          </div>

          <div className="bg-[#f4f3ef] p-2">
            <span className="block text-[7px] text-[#77736a]">
              ACTIVE USERS
            </span>
            <span className="mt-1 block text-xs font-semibold text-[#191917]">
              128
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {permissions.map((permission) => (
            <div
              key={permission.name}
              className="flex items-center justify-between gap-2"
            >
              <span className="text-[8px] text-[#514f49]">
                {permission.name}
              </span>

              <span className="text-[8px] text-[#77736a]">
                {permission.access}
              </span>

              <span
                className={`text-[7px] font-semibold ${
                  permission.status === "Active"
                    ? "text-[#617c62]"
                    : "text-[#a17d42]"
                }`}
              >
                {permission.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#f4f3ef] px-6 py-28 text-[#191917] lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* INTRO */}
        <div className="mb-16 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#a99570]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8b795b]">
                Our Expertise
              </span>
            </div>

            <h2 className="max-w-3xl text-5xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Technology that
              <br />
              <span className="font-normal text-[#99958b]">
                works for business.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-sm leading-8 text-[#69675f]">
              We combine software engineering, automation, data and security to
              create practical digital solutions for modern businesses.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a99570]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.17em] text-[#77736a]">
                Independent Technology Studio
              </span>
            </div>
          </div>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service) => {
            const isDark = service.theme === "dark";
            const isFeatured = service.theme === "featured";
            const isDarkSurface = isDark || isFeatured;

            return (
              <article
                key={service.number}
                className={`group relative flex flex-col overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:p-9 lg:p-10 ${
                  isDark
                    ? "border-[#171714] bg-[#171714] text-white hover:shadow-black/10"
                    : isFeatured
                    ? "border-[#292823] bg-[#292823] text-white hover:shadow-black/20"
                    : "border-[#deddd6] bg-[#faf9f6] text-[#191917] hover:border-[#c8b99a] hover:shadow-[#191917]/5"
                }`}
              >
                {/* CARD HEADER */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs tracking-[0.18em] ${
                      isDarkSurface ? "text-[#c8b99a]" : "text-[#a99570]"
                    }`}
                  >
                    {service.number} / 04
                  </span>

                  <span
                    className={`text-[9px] font-semibold tracking-[0.2em] ${
                      isDarkSurface ? "text-white/40" : "text-[#99958b]"
                    }`}
                  >
                    {service.label}
                  </span>
                </div>

                {/* TITLE */}
                <h3 className="mt-9 text-3xl font-medium leading-tight tracking-[-0.05em] sm:text-4xl">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className={`mt-4 max-w-lg text-sm leading-7 ${
                    isDarkSurface ? "text-white/55" : "text-[#69675f]"
                  }`}
                >
                  {service.description}
                </p>

                {/* INDIVIDUAL PRODUCT VISUAL */}
                {service.number === "01" && <SoftwarePreview />}
                {service.number === "02" && <AutomationPreview />}
                {service.number === "03" && <DashboardPreview />}
                {service.number === "04" && <SecurityPreview />}

                {/* CAPABILITIES */}
                <div
                  className={`mt-auto border-t pt-7 ${
                    isDarkSurface ? "border-white/15" : "border-[#191917]/10"
                  }`}
                >
                  <span
                    className={`mb-5 block text-[9px] font-semibold uppercase tracking-[0.2em] ${
                      isDarkSurface ? "text-white/35" : "text-[#99958b]"
                    }`}
                  >
                    What we deliver
                  </span>

                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className={`flex items-center gap-2 text-[11px] ${
                          isDarkSurface ? "text-white/75" : "text-[#514f49]"
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isDarkSurface ? "bg-[#c8b99a]" : "bg-[#a99570]"
                          }`}
                        />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CARD FOOTER */}
                <div
                  className={`mt-8 flex items-center justify-between border-t pt-5 ${
                    isDarkSurface ? "border-white/10" : "border-[#191917]/10"
                  }`}
                >
                  <span
                    className={`text-[9px] font-medium uppercase tracking-[0.17em] ${
                      isDarkSurface ? "text-white/30" : "text-[#99958b]"
                    }`}
                  >
                    THE WHITE CODE
                  </span>

                  <Link
                    href="#contact"
                    aria-label={`Discuss ${service.title}`}
                    className={`flex h-10 w-10 items-center justify-center border transition-all duration-300 group-hover:rotate-45 ${
                      isDarkSurface
                        ? "border-white/20 text-[#c8b99a] hover:border-[#c8b99a] hover:bg-[#c8b99a] hover:text-[#171714]"
                        : "border-[#191917]/20 text-[#191917] hover:border-[#a99570] hover:bg-[#a99570] hover:text-white"
                    }`}
                  >
                    ↗
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[#191917]/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-lg text-sm leading-7 text-[#77736a]">
            From individual digital products to connected business systems.
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#191917]"
          >
            Discuss your project
            <span className="text-[#a99570] transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
