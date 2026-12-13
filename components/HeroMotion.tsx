"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";

const HEADLINE_LINES = [
  { text: "WE CODE YOUR", className: "text-zinc-100" },
  { text: "DREAMS TO", className: "text-zinc-100" },
  { text: "SHAPE YOUR", className: "text-zinc-100" },
  { text: "FUTURE", className: "text-zinc-300" },
];

const SOCIAL_LINKS = [
  { label: "FACEBOOK", href: "https://facebook.com" },
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "TELEGRAM", href: "https://t.me" },
  { label: "LINKEDIN", href: "https://linkedin.com" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.68,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const actionVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HeroMotion() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex w-full flex-col items-center text-center"
    >
      {/* Eyebrow Badge */}
      <motion.p
        variants={lineVariants}
        className="mb-4 text-xs font-bold tracking-[0.38em] text-[#e11d2a] uppercase sm:text-sm"
      >
        PASSIONATE
      </motion.p>

      {/* Staggered Display Headline */}
      <h1 className="max-w-5xl text-4xl leading-[1.06] font-extrabold tracking-[0.03em] uppercase sm:text-6xl md:text-7xl lg:text-[5.25rem]">
        {HEADLINE_LINES.map((line) => (
          <span key={line.text} className="block overflow-hidden py-0.5">
            <motion.span
              variants={lineVariants}
              className={`block ${line.className}`}
            >
              {line.text}
            </motion.span>
          </span>
        ))}
      </h1>

      {/* Primary & Secondary Action Buttons */}
      <motion.div
        variants={actionVariants}
        className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:gap-7"
      >
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="#order"
            className="inline-flex min-w-[210px] items-center justify-center rounded-md bg-[#e03131] px-8 py-4 text-xs font-bold tracking-[0.22em] text-white uppercase shadow-[0_0_40px_rgba(224,49,49,0.55)] transition-colors duration-200 hover:bg-[#ef4444] sm:min-w-[240px]"
          >
            GET CREATIVE
          </Link>
        </motion.div>

        <span className="text-xs font-semibold tracking-[0.22em] text-zinc-400 uppercase">
          OR
        </span>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="#projects"
            className="inline-flex min-w-[210px] items-center justify-center rounded-md border border-white/15 bg-[#190809]/80 px-8 py-4 text-xs font-bold tracking-[0.22em] text-zinc-100 uppercase backdrop-blur-sm transition-colors duration-200 hover:border-white/30 hover:bg-[#260b0d] sm:min-w-[240px]"
          >
            EXPLORE NOW
          </Link>
        </motion.div>
      </motion.div>

      {/* Social Links Strip */}
      <motion.div variants={actionVariants} className="mt-14 flex flex-col items-center">
        <span className="text-[11px] font-semibold tracking-[0.28em] text-zinc-400 uppercase">
          LET&apos;S START
        </span>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {SOCIAL_LINKS.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold tracking-[0.24em] text-zinc-300/85 uppercase transition-colors duration-200 hover:text-white"
            >
              {social.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}