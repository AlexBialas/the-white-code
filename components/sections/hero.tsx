import Link from "next/link";

function ArchitectureVisual() {
  return (
    <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[650px]">
      <style>{`
        @keyframes orbitRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -9px, 0); }
        }

        @keyframes floatMedium {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 7px, 0); }
        }

        @keyframes lightPulse {
          0%, 100% {
            opacity: 0.35;
            scale: 0.94;
          }
          50% {
            opacity: 0.75;
            scale: 1.08;
          }
        }

        @keyframes pointGlow {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }

        .architecture-orbit {
          animation: orbitRotate 75s linear infinite;
          transform-origin: center;
        }

        .architecture-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        .architecture-float-medium {
          animation: floatMedium 7s ease-in-out infinite;
        }

        .architecture-light {
          animation: lightPulse 6s ease-in-out infinite;
          transform-origin: center;
        }

        .architecture-point {
          animation: pointGlow 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .architecture-orbit,
          .architecture-float-slow,
          .architecture-float-medium,
          .architecture-light,
          .architecture-point {
            animation: none !important;
          }
        }
      `}</style>

      {/* AMBIENT LIGHT */}
      <div className="architecture-light absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c8b99a]/35 blur-[110px]" />

      {/* BACKGROUND GRID */}
      <div
        className="absolute inset-[5%] opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,121,91,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(139,121,91,.18) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(circle, black 10%, transparent 75%)",
        }}
      />

      {/* OUTER ARCHITECTURE */}
      <div className="absolute inset-[9%] rounded-full border border-[#a99570]/40" />

      <div className="absolute inset-[16%] rounded-full border border-dashed border-[#a99570]/40" />

      {/* ROTATING ORBIT */}
      <div className="architecture-orbit absolute inset-[12%] rounded-full border border-[#a99570]/40">
        <span className="architecture-point absolute left-[12%] top-[15%] h-2.5 w-2.5 rounded-full bg-[#b9a783] shadow-[0_0_22px_#b9a783]" />

        <span className="architecture-point absolute bottom-[13%] right-[12%] h-2 w-2 rounded-full bg-white shadow-[0_0_22px_#a99570]" />
      </div>

      {/* ARCHITECTURAL CONNECTIONS */}
      <svg
        viewBox="0 0 600 620"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c8b99a" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#a99570" stopOpacity="1" />
            <stop offset="100%" stopColor="#c8b99a" stopOpacity="0.2" />
          </linearGradient>

          <radialGradient id="coreGlow">
            <stop offset="0%" stopColor="#c8b99a" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#c8b99a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* STRUCTURAL LINES */}
        <path
          d="M95 155 L300 270 L505 155"
          stroke="url(#goldLine)"
          strokeWidth="1.5"
        />

        <path
          d="M95 155 L95 455 L300 565"
          stroke="url(#goldLine)"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />

        <path
          d="M505 155 L505 455 L300 565"
          stroke="url(#goldLine)"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />

        <path
          d="M95 455 L300 340 L505 455"
          stroke="url(#goldLine)"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />

        <path
          d="M300 75 L300 270 M300 340 L300 565"
          stroke="#a99570"
          strokeOpacity="0.4"
          strokeDasharray="4 7"
        />

        <path
          d="M65 305 L230 305 M370 305 L535 305"
          stroke="#a99570"
          strokeOpacity="0.35"
          strokeDasharray="3 7"
        />

        {/* CENTRAL LIGHT */}
        <circle cx="300" cy="305" r="115" fill="url(#coreGlow)" />

        {/* ARCHITECTURE POINTS */}
        {[
          [95, 155],
          [505, 155],
          [95, 455],
          [505, 455],
          [300, 75],
          [300, 565],
        ].map(([cx, cy], index) => (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="#b9a783"
            className="architecture-point"
          />
        ))}
      </svg>

      {/* CENTRAL ARCHITECTURE OBJECT */}
      <div className="absolute left-1/2 top-1/2 flex h-[57%] w-[57%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        {/* SHADOW */}
        <div className="architecture-light absolute inset-[15%] rounded-full bg-[#a99570]/35 blur-[65px]" />

        {/* BACK DIAMOND */}
        <div className="architecture-float-slow absolute inset-[10%]">
          <div className="absolute inset-0 rotate-45 border border-[#a99570]/70 bg-gradient-to-br from-white/95 via-[#e5dccb]/85 to-[#c8b99a]/65 shadow-[0_30px_90px_rgba(80,65,40,0.16)]" />
        </div>

        {/* GLASS DIAMOND */}
        <div className="architecture-float-medium absolute inset-[20%]">
          <div className="absolute inset-0 rotate-45 border border-white bg-gradient-to-br from-white/95 via-[#f2eee5]/80 to-[#c8b99a]/65 shadow-[inset_0_0_35px_rgba(255,255,255,0.95)]" />
        </div>

        {/* INNER DIAMOND */}
        <div
          className="architecture-float-slow absolute inset-[30%]"
          style={{ animationDelay: "-3s" }}
        >
          <div className="absolute inset-0 rotate-45 border border-[#a99570]/65 bg-[#f7f5ef]/95 shadow-[0_15px_45px_rgba(80,65,40,0.14)]" />
        </div>

        {/* CENTRAL BRAND NAME */}
        <div className="relative z-10 flex h-[42%] w-[42%] items-center justify-center rounded-full border border-[#a99570]/50 bg-white/95 px-3 shadow-[0_15px_45px_rgba(80,65,40,0.18)] backdrop-blur-xl">
          <div className="text-center">
            <span className="block whitespace-nowrap text-[13px] font-semibold tracking-[0.12em] text-[#191917] sm:text-base">
              THE WHITE
            </span>

            <span className="mt-1 block whitespace-nowrap font-serif text-[18px] italic tracking-[0.08em] text-[#a99570] sm:text-xl">
              CODE
            </span>

            <span className="mx-auto mt-3 block h-px w-8 bg-[#a99570]/70" />
          </div>
        </div>
      </div>

      {/* SUBTLE TECHNICAL LABELS */}

      <span className="absolute bottom-[8%] left-[8%] font-mono text-[8px] tracking-widest text-[#a99570]/65">
        DIGITAL INFRASTRUCTURE
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#f4f3ef] text-[#191917]"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[650px] w-[650px] rounded-full bg-[#d9c9a9]/20 blur-[130px]" />

        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white/80 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 pb-12 pt-12 sm:px-10 lg:px-16 lg:pb-16 lg:pt-14">
        {/* BRAND INTRO */}
        <div className="mb-10 flex items-center justify-between border-b border-[#191917]/10 pb-6">
          <div className="flex items-center gap-4">
            <span className="h-px w-9 bg-[#a99570]" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#77736a] sm:text-[10px]">
              Independent Technology Studio
            </span>
          </div>

          <span className="hidden text-[9px] uppercase tracking-[0.2em] text-[#99958b] sm:block">
            Germany / Europe / Worldwide
          </span>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          {/* LEFT SIDE */}
          <div className="relative z-10 py-5 lg:py-12">
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a18c65]">
              Technology with purpose.
            </p>

            <h1 className="max-w-[720px] text-[clamp(3rem,6.2vw,6.7rem)] font-medium leading-[0.96] tracking-[-0.075em]">
              Technology,
              <br />
              <span className="font-serif font-normal italic text-[#a99570]">
                engineered
              </span>
              <br />
              for what&apos;s next.
            </h1>

            <p className="mt-8 max-w-[440px] text-sm leading-7 text-[#77736a] sm:text-base sm:leading-8">
              We build digital products, intelligent business systems and secure
              technology that turn complex challenges into meaningful progress.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="#contact"
                className="group inline-flex min-h-[60px] items-center justify-between gap-8 border border-[#191917] bg-[#191917] px-7 py-4 text-white transition-all duration-300 hover:border-[#a99570] hover:bg-[#a99570]"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  Start a conversation
                </span>

                <span className="text-xl text-[#c8b99a] transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>

              <Link
                href="#services"
                className="group inline-flex items-center gap-3 py-4 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#55534c] transition-colors hover:text-[#a99570]"
              >
                Explore our expertise
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </Link>
            </div>

            {/* FOUNDER SIGNATURE */}
            <div className="mt-12 flex items-center gap-4 border-t border-[#191917]/10 pt-6">
              <div className="flex h-11 w-11 items-center justify-center border border-[#a99570]/40 bg-white/60 font-serif text-lg italic text-[#a99570]">
                A.
              </div>

              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#292821]">
                  Aleksandra Białas
                </span>

                <span className="mt-1 block text-[8px] uppercase tracking-[0.2em] text-[#99958b]">
                  Founder & Software Engineer
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative py-5 lg:py-10">
            <ArchitectureVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
