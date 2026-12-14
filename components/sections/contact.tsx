"use client";

import { useTranslations } from "next-intl";

const contactAreas = [
  {
    number: "01",
    key: "web",
  },
  {
    number: "02",
    key: "automation",
  },
  {
    number: "03",
    key: "data",
  },
];

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <section
      id="contact"
      className="bg-[#f4f3ef] px-6 py-24 text-[#191917] sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* SECTION LABEL */}
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-8 bg-[#a99570]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8b795b]">
            {t("eyebrow")}
          </span>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-20">
          {/* LEFT */}
          <div>
            <p className="mb-6 text-sm text-[#77736a]">{t("title")}</p>

            <h2 className="max-w-4xl text-[clamp(3rem,6vw,6rem)] font-medium leading-[0.98] tracking-[-0.07em]">
              {t("headline")}
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#77736a] sm:text-base">
              {t("description")}
            </p>

            {/* EMAIL CTA */}
            <a
              href="mailto:hello@thewhitecode.studio?subject=Project%20inquiry%20-%20THE%20WHITE%20CODE"
              className="group mt-9 inline-flex min-h-[60px] w-full max-w-md items-center justify-between gap-6 bg-[#191917] px-7 py-4 text-white transition-colors duration-300 hover:bg-[#a99570]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                {t("button")}
              </span>

              <span className="text-xl text-[#c8b99a] transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

          {/* RIGHT */}
          <div className="border-t border-[#191917]/15 pt-8 lg:pb-2">
            <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b795b]">
              {t("expertiseTitle")}
            </p>

            <div>
              {contactAreas.map((area) => (
                <div
                  key={area.number}
                  className="grid grid-cols-[45px_1fr] items-center border-t border-[#191917]/15 py-6 last:border-b"
                >
                  <span className="text-[10px] tracking-wider text-[#a99570]">
                    {area.number}
                  </span>

                  <span className="text-base font-medium tracking-tight sm:text-lg">
                    {t(`expertise.${area.key}`)}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-6 text-[#77736a]">
              {t("location")}
            </p>
          </div>
        </div>

        {/* BOTTOM LINE */}
        <div className="mt-24 flex flex-col justify-between gap-3 border-t border-[#191917]/15 pt-6 sm:flex-row sm:items-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#77736a]">
            THE WHITE CODE
          </span>

          <span className="text-[9px] uppercase tracking-[0.15em] text-[#99958b]">
            {t("signature")}
          </span>
        </div>
      </div>
    </section>
  );
}
