"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface SkillItem {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string;
  icon: "code" | "palette" | "mobile" | "megaphone";
}

const SKILLS: SkillItem[] = [
  {
    id: "skill-web-dev",
    number: "01",
    title: "WEB DEVELOPMENT",
    description:
      "Building high-performance, scalable web applications using modern frameworks and best practices.",
    details:
      "Full-stack Next.js, React, TypeScript, Node.js, and relational database architectures engineered for speed, SEO, and maintainability.",
    icon: "code",
  },
  {
    id: "skill-ui-ux",
    number: "02",
    title: "UI/UX DESIGN",
    description:
      "Crafting intuitive and visually stunning user experiences that engage and delight users.",
    details:
      "Wireframes, interactive prototypes, design systems, and responsive layouts focused on clarity, accessibility, and conversion.",
    icon: "palette",
  },
  {
    id: "skill-mobile",
    number: "03",
    title: "MOBILE SOLUTIONS",
    description:
      "Developing cross-platform mobile apps that provide seamless performance on iOS and Android.",
    details:
      "Smooth mobile interfaces, offline-ready state flows, and API-driven features built for consistent performance across devices.",
    icon: "mobile",
  },
  {
    id: "skill-brand",
    number: "04",
    title: "BRAND STRATEGY",
    description:
      "Defining unique brand identities that resonate with your target audience and stand out.",
    details:
      "Visual positioning, typography and color systems, campaign messaging, and growth-focused digital brand guidelines.",
    icon: "megaphone",
  },
];

function SkillIcon({ type }: { type: SkillItem["icon"] }) {
  switch (type) {
    case "code":
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9.5 10 7.5 12l2 2M14.5 10l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "palette":
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3c2.4 0 4.2-1.8 4.2-4.2A9 9 0 0 0 12 3Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="11.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mobile":
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 18h2" strokeLinecap="round" />
        </svg>
      );
    case "megaphone":
      return (
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            d="M19 6 9 10H5a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h4l10 4V6Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7 15v4a2 2 0 0 0 2 2h1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function SkillSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="skills"
      aria-label="Core Skills"
      className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-20 px-6 py-24 sm:px-10 lg:px-14"
    >
      {/* Layered SKILL + DON'T LIMIT Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-20 flex w-full items-center justify-center select-none"
      >
        <h2 className="text-[4.25rem] leading-none font-black tracking-[0.03em] text-white uppercase sm:text-[6.75rem] md:text-[8.5rem] lg:text-[10rem]">
          SKILL
        </h2>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="bg-[#e03131] px-3 py-1 text-xs font-extrabold tracking-[0.22em] text-white uppercase shadow-[0_8px_24px_rgba(224,49,49,0.55)] sm:px-4 sm:py-1.5 sm:text-base md:text-xl">
            DON&apos;T LIMIT
          </span>
        </div>
      </motion.div>

      {/* 4-Column Skill Grid */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((skill, index) => {
          const isOpen = expandedId === skill.id;

          return (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-xl border border-indigo-300/10 bg-gradient-to-b from-[#131c3d]/55 via-[#0d1329]/45 to-transparent p-6 transition-colors duration-300 hover:border-[#ef4444]/40"
            >
              <div>
                {/* Number + Icon */}
                <div className="font-mono text-base font-bold text-white tabular-nums">
                  {skill.number}
                </div>

                <div className="mt-3.5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] transition-colors duration-300 group-hover:border-[#ef4444]/50 group-hover:bg-[#e03131]/15">
                  <SkillIcon type={skill.icon} />
                </div>

                {/* Title & Description */}
                <h3 className="mt-6 text-sm font-extrabold tracking-[0.14em] text-white uppercase sm:text-[0.95rem]">
                  {skill.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
                  {skill.description}
                </p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden pt-3 text-xs leading-relaxed text-rose-200/85"
                    >
                      {skill.details}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* READ MORE + Toggle */}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : skill.id)}
                aria-expanded={isOpen}
                className="mt-6 inline-flex w-fit cursor-pointer flex-col items-start text-left transition-colors"
              >
                <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white uppercase group-hover:text-[#fb7185]">
                  {isOpen ? "SHOW LESS" : "READ MORE"}
                </span>
                <span className="mt-1 font-mono text-sm leading-none font-bold text-white group-hover:text-[#ef4444]">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}