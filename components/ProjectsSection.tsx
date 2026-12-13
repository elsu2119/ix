"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "motion/react";

interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

interface StatementOption {
  id: string;
  badge: string;
  displayWord: string;
  taglineLeft: string;
  taglineRight: string;
  statement: string;
}

const STATEMENT_OPTIONS: StatementOption[] = [
  {
    id: "project-pulse",
    badge: "PROJECT PULSE",
    displayWord: "PULSE",
    taglineLeft: "DIGITAL",
    taglineRight: "STUDIO",
    statement:
      "Project Pulse is a dynamic studio built to turn ambitious ideas into high-performing digital products. We combine custom engineering, standout visual design, and data-smart growth strategies to help modern brands scale globally.",
  },
  {
    id: "project-prism",
    badge: "DESIGN & PRODUCT FOCUSED",
    displayWord: "PRISM",
    taglineLeft: "INNOVATION",
    taglineRight: "LAB",
    statement:
      "Project Prism is an innovation lab focused on crafting intuitive, memorable digital experiences. From scalable web platforms to sharp brand systems and conversion-driven campaigns, we help businesses stand out and move faster.",
  },
  {
    id: "project-vanguard",
    badge: "SHORT & PUNCHY",
    displayWord: "VANGUARD",
    taglineLeft: "BOLD",
    taglineRight: "SYSTEMS",
    statement:
      "Project Vanguard transforms complex business challenges into sleek digital solutions. We unite custom software, bold creative direction, and targeted marketing to fuel measurable growth across markets.",
  },
  {
    id: "project-horizon",
    badge: "STRATEGY & GROWTH FOCUSED",
    displayWord: "HORIZON",
    taglineLeft: "FULL-STACK",
    taglineRight: "PARTNER",
    statement:
      "Project Horizon is a full-stack digital partner engineered for sustainable momentum. We build tailor-made applications, cohesive brand identities, and high-impact marketing engines designed to capture attention and drive lasting results.",
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "project-issue-sprint-tracker",
    number: "01.",
    category: "Developer Productivity / SaaS",
    title: "Full-Stack Issue & Sprint Tracker",
    description:
      "A multi-tenant Kanban/Scrum app with role-based access control (Admin, Developer, Viewer), drag-and-drop boards, real-time notifications (WebSockets), and REST/GraphQL APIs.",
    tags: ["RBAC", "WebSockets", "REST / GraphQL", "Kanban / Scrum"],
    href: "#contact",
  },
  {
    id: "project-cicd-dashboard",
    number: "02.",
    category: "DevOps & Release Engineering",
    title: "CI/CD & Deployment Dashboard",
    description:
      "A service that ingests webhooks from GitHub/GitLab to visualize build statuses, deployment frequency, and rollback triggers.",
    tags: ["Webhooks", "GitHub / GitLab", "CI/CD", "Rollbacks"],
    href: "#contact",
  },
  {
    id: "project-resource-portal",
    number: "03.",
    category: "Agency & Project Operations",
    title: "Client & Resource Allocation Portal",
    description:
      "An internal tool for software agencies to track developer hours, project budgets, and milestone deliverables.",
    tags: ["Time Tracking", "Budgets", "Milestones", "Client Portal"],
    href: "#contact",
  },
  {
    id: "project-code-review-assistant",
    number: "04.",
    category: "Engineering Automation / AI",
    title: "Automated Code Review / Documentation Assistant",
    description:
      "A CLI or web tool that parses pull requests to generate changelogs, API docs, or static analysis summaries.",
    tags: ["CLI & Web", "PR Automation", "API Docs", "Static Analysis"],
    href: "#contact",
  },
];

const LOOP_INTERVAL_MS = 6800;

const displayContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

const displayLetterVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
    scale: 0.92,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const typewriterContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.45,
    },
  },
};

const typewriterCharVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 6,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
};

const statementContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.028,
      delayChildren: 1.15,
    },
  },
};

const statementWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STATEMENT_OPTIONS.length);
    }, LOOP_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  const currentStatement = STATEMENT_OPTIONS[activeIndex];
  const displayLetters = currentStatement.displayWord.split("");
  const leftLetters = currentStatement.taglineLeft.split("");
  const rightLetters = currentStatement.taglineRight.split("");
  const statementWords = currentStatement.statement.split(" ");

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-20 px-6 py-24 sm:px-10 lg:px-14"
    >
      {/* Section Header */}
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] uppercase sm:text-5xl">
            <span className="text-white">FEATURED </span>
            <span className="bg-gradient-to-r from-[#ef4444] via-[#f43f5e] to-[#fb7185] bg-clip-text text-transparent">
              PROJECTS
            </span>
          </h2>

          <span
            aria-hidden="true"
            className="mt-4 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#ef4444] to-[#fb7185]"
          />
        </div>

        <p className="max-w-md text-[15px] leading-[1.7] font-normal text-slate-300/80">
          Practical engineering systems built for agile teams, release pipelines,
          agency operations, and automated code workflows.
        </p>
      </div>

      {/* Timed Letter-Writing Statement Block */}
      <div
        key={currentStatement.id}
        className="mb-16 flex w-full flex-col items-center justify-center py-6 text-center"
      >
        {/* Option Switcher Pills */}
        <div
          role="tablist"
          aria-label="Project positioning statements"
          className="mb-6 flex flex-wrap items-center justify-center gap-2"
        >
          {STATEMENT_OPTIONS.map((option, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-md border px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 ${
                  isActive
                    ? "border-[#ef4444] bg-[#e03131] text-white shadow-[0_4px_16px_rgba(224,49,49,0.4)]"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {option.badge}
              </button>
            );
          })}
        </div>

        <div className="relative flex w-full items-center justify-center select-none">
          <motion.h3
            variants={displayContainerVariants}
            initial="hidden"
            animate="visible"
            aria-label={currentStatement.displayWord}
            className="flex items-center justify-center text-[3.25rem] leading-none font-black tracking-[0.04em] text-white uppercase sm:text-[5.75rem] md:text-[7.5rem] lg:text-[9rem]"
          >
            {displayLetters.map((char, index) => (
              <motion.span
                key={`${currentStatement.id}-display-${index}`}
                variants={displayLetterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h3>

          <motion.div
            variants={typewriterContainerVariants}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2.5 sm:gap-4">
              <span
                aria-label={currentStatement.taglineLeft}
                className="inline-flex text-sm font-extrabold tracking-[0.26em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-xl md:text-2xl lg:text-[1.75rem]"
              >
                {leftLetters.map((char, index) => (
                  <motion.span
                    key={`${currentStatement.id}-left-${index}`}
                    variants={typewriterCharVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>

              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                aria-label={currentStatement.taglineRight}
                className="inline-flex items-center bg-[#e03131] px-2.5 py-1 text-sm font-extrabold tracking-[0.26em] text-white uppercase shadow-[0_6px_24px_rgba(224,49,49,0.5)] sm:px-4 sm:py-1.5 sm:text-xl md:text-2xl lg:text-[1.75rem]"
              >
                {rightLetters.map((char, index) => (
                  <motion.span
                    key={`${currentStatement.id}-right-${index}`}
                    variants={typewriterCharVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </div>
          </motion.div>
        </div>

        <motion.p
          variants={statementContainerVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:mt-10 sm:text-base md:text-[1.05rem]"
        >
          {statementWords.map((word, index) => (
            <motion.span
              key={`${currentStatement.id}-word-${index}`}
              variants={statementWordVariants}
              className="mr-[0.32em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            id={project.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-slate-400/25 bg-gradient-to-b from-[#131c3d]/85 via-[#0d1329]/80 to-[#080c1a]/90 p-8 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-solid hover:border-[#ef4444]/65 hover:from-[#1b1638]/90 hover:via-[#14102b]/85 hover:to-[#0c091a]/95 hover:shadow-[0_18px_45px_rgba(225,29,42,0.2)]"
          >
            {/* Top Crimson Accent Bar */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#ef4444]/80 via-[#fb7185]/60 to-transparent"
            />

            {/* Subtle Inner Inset Frame */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-xl border border-white/[0.04] transition-colors duration-300 group-hover:border-[#ef4444]/20"
            />

            {/* Watermark index */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 -bottom-5 font-mono text-[6.5rem] leading-none font-black tracking-[-0.06em] text-indigo-200/[0.04] tabular-nums select-none transition-colors duration-300 group-hover:text-[#ef4444]/[0.1]"
            >
              {project.number}
            </span>

            <div className="relative z-10">
              <span className="inline-block rounded-md border border-[#ef4444]/35 bg-[#ef4444]/10 px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#fb7185] uppercase">
                {project.category}
              </span>

              <h3 className="mt-5 text-[1.125rem] leading-[1.35] font-bold tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-rose-100">
                {project.title}
              </h3>

              <p className="mt-3.5 text-[14.5px] leading-[1.7] font-normal text-slate-300/80">
                {project.description}
              </p>
            </div>

            {/* Tech Tags & Action Link */}
            <div className="relative z-10 mt-8 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.02em] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={project.href}
                className="mt-5 inline-flex items-center gap-2 font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#f43f5e] uppercase transition-colors duration-200 hover:text-white"
              >
                <span>REQUEST CASE STUDY</span>
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}