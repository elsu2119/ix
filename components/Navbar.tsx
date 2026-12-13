"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SERVICE_ITEMS = [
  { label: "MOBILE APP", href: "#services-mobile-app" },
  { label: "WEB APPLICATION", href: "#services-web-application" },
  { label: "E-COMMERCE", href: "#services-ecommerce" },
  { label: "ERP", href: "#services-erp" },
];

function BrandMonogram({ onSelectHome }: { onSelectHome: () => void }) {
  return (
    <Link
      href="#home"
      aria-label="Home"
      onClick={onSelectHome}
      className="group inline-flex items-center focus:outline-none"
    >
      <svg
        width="44"
        height="36"
        viewBox="0 0 88 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#9e2323] transition-colors duration-200 group-hover:text-[#c92a2a]"
      >
        <path d="M8 10H24V62H8V10Z" stroke="currentColor" strokeWidth="3.2" />
        <path
          d="M12 14L20 58M20 14L12 58"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <path
          d="M24 10L64 62M64 10L24 62"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M44 10L80 62M80 10L44 62"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="M34 22L44 36L34 50L24 36L34 22Z"
          stroke="currentColor"
          strokeWidth="1.4"
          opacity="0.75"
        />
      </svg>
    </Link>
  );
}

export default function Navbar() {
  const [activeNav, setActiveNav] = useState<string>("HOME");
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  function handleMouseEnter() {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(true);
  }

  function handleMouseLeave() {
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  }

  const getNavItemClasses = (name: string) => {
    const isActive = activeNav === name;
    return [
      "relative py-1.5 text-xs font-semibold tracking-[0.22em] transition-colors duration-200",
      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-[#ef4444] after:transition-transform after:duration-200",
      isActive
        ? "text-[#ef4444] after:scale-x-100 after:shadow-[0_0_10px_rgba(239,68,68,0.85)]"
        : "text-zinc-400 hover:text-white after:scale-x-0 hover:after:scale-x-100",
    ].join(" ");
  };

  return (
    <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
      <BrandMonogram onSelectHome={() => setActiveNav("HOME")} />

      <nav
        aria-label="Primary Navigation"
        className="hidden items-center gap-8 md:flex lg:gap-10"
      >
        {/* HOME */}
        <Link
          href="#home"
          onClick={() => setActiveNav("HOME")}
          className={getNavItemClasses("HOME")}
        >
          HOME
        </Link>

        {/* SERVICE Dropdown */}
        <div
          ref={dropdownRef}
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-haspopup="menu"
            onClick={() => {
              setActiveNav("SERVICE");
              setServicesOpen((prev) => !prev);
            }}
            className={`${getNavItemClasses("SERVICE")} inline-flex items-center gap-1.5 focus:outline-none`}
          >
            <span>SERVICE</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {servicesOpen && (
            <div
              role="menu"
              aria-label="Service Options"
              className="absolute left-0 mt-3 w-56 rounded-lg border border-white/10 bg-[#0b0f1d]/95 py-2 shadow-2xl backdrop-blur-md"
            >
              {SERVICE_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  onClick={() => {
                    setActiveNav("SERVICE");
                    setServicesOpen(false);
                  }}
                  className="block px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-zinc-300 transition-colors duration-150 hover:bg-red-600/15 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* PROJECTS */}
        <Link
          href="#projects"
          onClick={() => setActiveNav("PROJECTS")}
          className={getNavItemClasses("PROJECTS")}
        >
          PROJECTS
        </Link>

        {/* CONTACT US */}
        <Link
          href="#contact"
          onClick={() => setActiveNav("CONTACT US")}
          className={getNavItemClasses("CONTACT US")}
        >
          CONTACT US
        </Link>
      </nav>

      <Link
        href="/order"
        className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e8252a] px-7 py-3 font-mono text-xs font-extrabold tracking-[0.2em] text-white uppercase shadow-[0_0_28px_rgba(232,37,42,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f43f5e]"
      >
        MAKE ORDER
      </Link>
    </header>
  );
}