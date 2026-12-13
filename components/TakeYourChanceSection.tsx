"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

export default function TakeYourChanceSection() {
  const [showMore, setShowMore] = useState(false);
  const [isEmailBoxOpen, setIsEmailBoxOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSendEmailSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setSubmittedEmail(trimmedEmail);

    const subject = encodeURIComponent("Free Consultation Request");
    const body = encodeURIComponent(
      `Client Email: ${trimmedEmail}${note.trim() ? `\n\nProject Note:\n${note.trim()}` : ""}`
    );
    window.location.href = `mailto:hello@ixtechnologies.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="take-your-chance"
      aria-labelledby="take-your-chance-heading"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-24 text-center sm:px-10 lg:py-32"
    >
      {/* Layered TAKE YOUR CHANCE Lockup */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full items-center justify-center select-none"
      >
        <h2
          id="take-your-chance-heading"
          className="text-[2.35rem] leading-none font-black tracking-[0.03em] text-white uppercase sm:text-[4.25rem] md:text-[5.75rem] lg:text-[7rem]"
        >
          TAKE YOUR CHANCE
        </h2>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="bg-[#e03131] px-3 py-1 text-[11px] font-extrabold tracking-[0.2em] text-white uppercase shadow-[0_8px_24px_rgba(224,49,49,0.55)] sm:px-4 sm:py-1.5 sm:text-sm md:text-lg">
            GET A FREE CONSULTATION
          </span>
        </div>
      </motion.div>

      {/* Consultation Copy */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-10 max-w-2xl"
      >
        <h3 className="text-lg font-extrabold tracking-[0.14em] text-white uppercase sm:text-2xl">
          GET A FREE CONSULTATION
        </h3>

        <p className="mt-4 text-sm leading-relaxed text-slate-300/85 sm:text-base">
          Our expert team is ready to provide you with insights and strategies
          to elevate your brand. We offer a comprehensive analysis of your
          current digital presence and a roadmap to achieving your project goals
          through innovation and expertise.
        </p>

        <AnimatePresence initial={false}>
          {showMore && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden pt-4 text-sm leading-relaxed text-rose-200/85"
            >
              During your session, we review architecture or design bottlenecks,
              prioritize quick wins and milestones, and outline clear next steps
              with transparent scope and timelines.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Action Row: READ MORE, Send Email, LET'S DO IT */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            className="cursor-pointer rounded-md border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.2em] text-white uppercase transition-all duration-200 hover:border-[#ef4444]/60 hover:bg-white/[0.08]"
          >
            {showMore ? "SHOW LESS" : "READ MORE"}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsEmailBoxOpen((prev) => !prev);
              setSubmittedEmail(null);
            }}
            aria-expanded={isEmailBoxOpen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-indigo-300/20 bg-[#131c3d]/80 px-5 py-2.5 font-mono text-xs font-bold tracking-[0.18em] text-slate-200 uppercase transition-all duration-200 hover:border-[#ef4444]/60 hover:text-white"
          >
            <span>Send Email</span>
          </button>

          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-[#e03131] px-6 py-2.5 text-xs font-extrabold tracking-[0.22em] text-white uppercase shadow-[0_8px_24px_rgba(224,49,49,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ef4444]"
          >
            LET&apos;S DO IT
          </Link>
        </div>

        {/* Expandable Email Input Box */}
        <AnimatePresence initial={false}>
          {isEmailBoxOpen && (
            <motion.form
              onSubmit={handleSendEmailSubmit}
              initial={{ opacity: 0, y: 12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 8, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 max-w-xl overflow-hidden text-left"
            >
              <div className="rounded-xl border border-indigo-300/20 bg-gradient-to-b from-[#131c3d]/90 via-[#0d1329]/85 to-[#080c1a]/95 p-5 shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-md">
                <label
                  htmlFor="consultation-email-input"
                  className="block font-mono text-[11px] font-bold tracking-[0.18em] text-[#fb7185] uppercase"
                >
                  Your Email Address
                </label>

                <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="consultation-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full flex-1 rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#ef4444] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#e03131] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors duration-200 hover:bg-[#ef4444]"
                  >
                    Send
                  </button>
                </div>

                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional: brief project or consultation topic..."
                  aria-label="Optional consultation topic"
                  className="mt-3 w-full rounded-lg border border-white/10 bg-[#060916]/75 px-4 py-2 text-xs text-slate-200 placeholder-slate-500 transition-colors focus:border-[#ef4444]/70 focus:outline-none"
                />

                {submittedEmail && (
                  <p className="mt-3 font-mono text-xs text-emerald-300/90">
                    Prepared consultation email for{" "}
                    <span className="font-semibold text-white">
                      {submittedEmail}
                    </span>
                    .
                  </p>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}