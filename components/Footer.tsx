"use client";

import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Contact us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      aria-label="Site Footer"
      className="relative z-10 mt-12 w-full overflow-hidden border-t border-indigo-300/15 bg-[#050814] text-white"
    >
      {/* Subtle dot grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      {/* Sapphire-indigo & subtle crimson radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,rgba(29,78,216,0.28)_0%,rgba(19,28,61,0.18)_42%,rgba(5,8,20,0.97)_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_80%,rgba(224,49,49,0.1)_0%,transparent_50%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-16 pb-10 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="#home"
              aria-label="IX Technologies Home"
              className="inline-flex items-center select-none"
            >
              <svg
                width="64"
                height="52"
                viewBox="0 0 96 78"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-white transition-colors duration-200 hover:text-rose-100"
              >
                <path
                  d="M10 10H28V68H10V10Z"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <path
                  d="M14 14L24 64M24 14L14 64"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M28 10L68 68M68 10L28 68"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <path
                  d="M48 10L86 68M86 10L48 68"
                  stroke="currentColor"
                  strokeWidth="3.5"
                />
                <circle cx="48" cy="39" r="3" fill="#ef4444" />
                <circle cx="28" cy="24" r="2.2" fill="currentColor" />
                <circle cx="68" cy="54" r="2.2" fill="currentColor" />
              </svg>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-[1.75] text-slate-300/80">
              Empowering businesses through digital excellence. We provide
              comprehensive IT and marketing solutions tailored to your unique
              needs, helping you scale and succeed in the digital era.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#contact"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-300/15 bg-[#131c3d]/70 text-xs font-bold text-slate-200 transition-all duration-200 hover:border-[#ef4444]/60 hover:bg-[#e03131]/20 hover:text-white"
              >
                f
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-300/15 bg-[#131c3d]/70 text-xs font-bold text-slate-200 transition-all duration-200 hover:border-[#ef4444]/60 hover:bg-[#e03131]/20 hover:text-white"
              >
                ◎
              </a>
              <a
                href="#contact"
                aria-label="Telegram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-300/15 bg-[#131c3d]/70 text-xs font-bold text-slate-200 transition-all duration-200 hover:border-[#ef4444]/60 hover:bg-[#e03131]/20 hover:text-white"
              >
                ✈
              </a>
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-300/15 bg-[#131c3d]/70 text-xs font-bold text-slate-200 transition-all duration-200 hover:border-[#ef4444]/60 hover:bg-[#e03131]/20 hover:text-white"
              >
                in
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-[0.04em] text-white">
              Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300/80">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#fb7185]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Address Column */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-[0.04em] text-white">
              Address
            </h2>
            <div className="mt-4 space-y-3.5 text-xs leading-relaxed text-slate-300/80">
              <p className="text-sm text-slate-200">Adama - Head Office,</p>

              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                  EMAIL US:{" "}
                  <a
                    href="mailto:ixsolutions01@gmail.com"
                    className="font-normal text-slate-200 transition-colors hover:text-[#fb7185]"
                  >
                    ixsolutions01@gmail.com
                  </a>
                </p>
              </div>

              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                  CALL US:{" "}
                  <span className="font-normal text-slate-200">
                    0910068212 / 0922543579 / 0962018602
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Location Map Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold tracking-[0.04em] text-white">
                Location
              </h2>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Adama+Ethiopia"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#f43f5e] uppercase transition-colors hover:text-white"
              >
                OPEN MAP →
              </a>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-indigo-300/15 bg-[#0d1329]/90 shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
              <iframe
                title="Adama Ethiopia Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=39.20%2C8.50%2C39.34%2C8.59&layer=mapnik&marker=8.54%2C39.27"
                className="h-36 w-full border-0 opacity-85 invert hue-rotate-180 contrast-110"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/[0.08] pt-6 text-center font-mono text-xs text-slate-400">
          © IX Technologies
        </div>
      </div>
    </footer>
  );
}