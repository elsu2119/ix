"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "motion/react";

const DISPLAY_WORD = "CREATIVE".split("");
const TAGLINE_LEFT = "PASSIONATE".split("");
const TAGLINE_RIGHT = "ENERGY".split("");
const DESCRIPTION_WORDS =
  "IX Technologies is a creative powerhouse dedicated to transforming your digital vision into reality. We specialize in bespoke software solutions, cutting-edge designs, and strategic marketing that drives success and growth for your business worldwide.".split(
    " "
  );

// Total loop duration in milliseconds (write-in + reading pause before replay)
const LOOP_INTERVAL_MS = 6500;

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
      staggerChildren: 0.055,
      delayChildren: 0.5,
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

const descriptionContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 1.25,
    },
  },
};

const descriptionWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function CreativeStatementSection() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCycle((prev) => prev + 1);
    }, LOOP_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="About IX Technologies"
      className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-28 text-center sm:px-10 lg:py-36"
    >
      {/* Re-mounts cleanly on each timer cycle to replay the letter-writing effect */}
      <div key={cycle} className="flex w-full flex-col items-center">
        {/* Layered CREATIVE + PASSIONATE ENERGY Lockup */}
        <div className="relative flex w-full items-center justify-center select-none">
          {/* Giant Background Word: CREATIVE */}
          <motion.h2
            variants={displayContainerVariants}
            initial="hidden"
            animate="visible"
            aria-label="CREATIVE"
            className="flex items-center justify-center text-[3.5rem] leading-none font-black tracking-[0.04em] text-white uppercase sm:text-[6.25rem] md:text-[8rem] lg:text-[9.75rem]"
          >
            {DISPLAY_WORD.map((char, index) => (
              <motion.span
                key={`creative-${index}`}
                variants={displayLetterVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>

          {/* Centered Overlay: PASSIONATE [ENERGY] */}
          <motion.div
            variants={typewriterContainerVariants}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2.5 sm:gap-4">
              {/* PASSIONATE */}
              <span
                aria-label="PASSIONATE"
                className="inline-flex text-sm font-extrabold tracking-[0.26em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-xl md:text-2xl lg:text-[1.75rem]"
              >
                {TAGLINE_LEFT.map((char, index) => (
                  <motion.span
                    key={`passionate-${index}`}
                    variants={typewriterCharVariants}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>

              {/* ENERGY on Crimson Highlight Pill */}
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.95,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                aria-label="ENERGY"
                className="inline-flex items-center bg-[#e03131] px-2.5 py-1 text-sm font-extrabold tracking-[0.26em] text-white uppercase shadow-[0_6px_24px_rgba(224,49,49,0.5)] sm:px-4 sm:py-1.5 sm:text-xl md:text-2xl lg:text-[1.75rem]"
              >
                {TAGLINE_RIGHT.map((char, index) => (
                  <motion.span
                    key={`energy-${index}`}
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

        {/* Typewriter / Word-by-Word Description Paragraph */}
        <motion.p
          variants={descriptionContainerVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:mt-10 sm:text-base md:text-[1.05rem]"
        >
          {DESCRIPTION_WORDS.map((word, index) => (
            <motion.span
              key={`desc-${index}`}
              variants={descriptionWordVariants}
              className="mr-[0.32em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </section>
  );
}