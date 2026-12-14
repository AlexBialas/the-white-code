import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const services = [
  {
    number: "01",
    key: "websites",
  },
  {
    number: "02",
    key: "applications",
  },
  {
    number: "03",
    key: "automation",
  },
  {
    number: "04",
    key: "data",
  },
] as const;

export default function Services() {
  const t = useTranslations("Services");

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
                {t("eyebrow")}
              </span>
            </div>

            <h2 className="max-w-3xl text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.065em]">
              {t("title").split(".")[0]}.
              <br />
              <span className="font-serif font-normal italic text-[#a99570]">
                {t("title").split(".").slice(1).join(".").trim()}
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-sm leading-8 text-[#69675f] sm:text-base">
              {t("description")}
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
                  {t(`items.${service.key}.title`)}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#8b795b] sm:text-sm">
                  {t(`items.${service.key}.examples`)}
                </p>
              </div>

              {/* DESCRIPTION */}
              <p className="max-w-lg text-sm leading-7 text-[#77736a]">
                {t(`items.${service.key}.description`)}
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
              {t("ctaTitle")}
            </span>

            <h3 className="mt-4 max-w-xl text-3xl font-medium leading-tight tracking-[-0.05em] sm:text-4xl">
              {t("ctaDescription")}
            </h3>
          </div>

          <div className="flex items-center lg:justify-start">
            <Link
              href="#contact"
              className="group inline-flex min-h-[60px] w-full max-w-md items-center justify-between gap-8 border border-[#191917] bg-[#191917] px-7 py-4 text-white transition-all duration-300 hover:border-[#a99570] hover:bg-[#a99570]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                {t("ctaButton")}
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
            {t("footerNote")}
          </span>
        </div>
      </div>
    </section>
  );
}
