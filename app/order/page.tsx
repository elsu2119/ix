"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const SERVICE_OPTIONS = [
  "Mobile App",
  "Web Application",
  "E-Commerce",
  "ERP",
  "UI / UX Design",
  "Web Design",
  "Google Ads",
  "Branding",
  "Social Media",
];

const BUDGET_RANGES = [
  "Under 150,000 ETB",
  "150,000 – 400,000 ETB",
  "400,000 – 1,000,000 ETB",
  "1,000,000+ ETB",
];

export default function MakeOrderPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Identity
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Step 2: Project Scope, Budget (ETB) & Comment
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [details, setDetails] = useState("");
  const [comment, setComment] = useState("");

  // Step 3: Confirmation state
  const [submitted, setSubmitted] = useState(false);

  const handleStepOneNext = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setStep(2);
  };

  const handleStepTwoNext = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep(3);
  };

  const handleFinalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `New Project Order: ${service} (${budget})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Service: ${service}`,
        `Estimated Budget: ${budget}`,
        details.trim() ? `\nProject Details:\n${details.trim()}` : null,
        comment.trim() ? `\nComment:\n${comment.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    );

    setSubmitted(true);
    window.location.href = `mailto:hello@ixtechnologies.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050814] text-white">
      {/* Subtle dot grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:28px_28px]"
      />

      {/* Sapphire-indigo & crimson ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_26%,rgba(29,78,216,0.34)_0%,rgba(19,28,61,0.22)_40%,rgba(5,8,20,0.97)_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_82%,rgba(224,49,49,0.14)_0%,transparent_48%)]"
      />

      {/* Top Bar: IX Brand Mark + BACK TO HOME */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
        <Link
          href="/"
          aria-label="IX Technologies Home"
          className="inline-flex items-center select-none"
        >
          <span className="bg-gradient-to-b from-[#ff3b30] via-[#e02424] to-[#9b1c1c] bg-clip-text text-3xl font-black tracking-[-0.06em] text-transparent drop-shadow-[0_0_14px_rgba(224,36,36,0.35)]">
            IX
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.22em] text-slate-300 uppercase transition-colors duration-200 hover:text-white"
        >
          <span aria-hidden="true">←</span>
          <span>BACK TO HOME</span>
        </Link>
      </header>

      {/* Centered Multi-Step Card */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-4xl items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full rounded-2xl border border-indigo-300/15 bg-gradient-to-b from-[#131c3d]/90 via-[#0d1329]/90 to-[#080c1a]/95 px-6 py-10 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-12 sm:py-14">
          {/* Stepper (1 - 2 - 3) */}
          <div
            role="group"
            aria-label="Order progress"
            className="mx-auto mb-10 flex max-w-md items-center justify-between"
          >
            {([1, 2, 3] as const).map((stepNum, idx) => {
              const isActive = step === stepNum;
              const isCompleted = step > stepNum;

              return (
                <div
                  key={stepNum}
                  className={`flex items-center ${idx < 2 ? "flex-1" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        stepNum < step ||
                        (stepNum === 2 && name.trim() && email.trim())
                      ) {
                        setStep(stepNum);
                      }
                    }}
                    aria-current={isActive ? "step" : undefined}
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? "border-[#e03131] bg-[#e03131]/20 text-white shadow-[0_0_20px_rgba(224,49,49,0.55)]"
                        : isCompleted
                        ? "border-[#e03131]/60 bg-[#e03131]/25 text-rose-200"
                        : "border-indigo-300/15 bg-[#0a0f22] text-slate-500"
                    }`}
                  >
                    {stepNum}
                  </button>

                  {idx < 2 && (
                    <div
                      aria-hidden="true"
                      className={`mx-2 h-[2px] flex-1 transition-colors duration-300 ${
                        step > stepNum ? "bg-[#e03131]" : "bg-white/10"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.form
                key="step-1"
                onSubmit={handleStepOneNext}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-xl"
              >
                <div className="text-center">
                  <h1 className="text-2xl font-black tracking-[0.03em] uppercase sm:text-4xl">
                    <span className="text-white">YOUR </span>
                    <span className="text-[#e03131]">IDENTITY</span>
                  </h1>
                  <p className="mt-2.5 text-sm text-slate-300/80">
                    Start by introducing yourself.
                  </p>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <label
                      htmlFor="identity-name"
                      className="block font-mono text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase"
                    >
                      NAME
                    </label>
                    <input
                      id="identity-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name"
                      className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e03131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="identity-email"
                      className="block font-mono text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase"
                    >
                      EMAIL
                    </label>
                    <input
                      id="identity-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e03131] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#e03131] px-7 py-3 font-mono text-xs font-extrabold tracking-[0.18em] text-white uppercase shadow-[0_6px_22px_rgba(224,49,49,0.45)] transition-all duration-200 hover:bg-[#ef4444]"
                  >
                    <span>NEXT STEP</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form
                key="step-2"
                onSubmit={handleStepTwoNext}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-xl"
              >
                <div className="text-center">
                  <h1 className="text-2xl font-black tracking-[0.03em] uppercase sm:text-4xl">
                    <span className="text-white">PROJECT </span>
                    <span className="text-[#e03131]">SCOPE</span>
                  </h1>
                  <p className="mt-2.5 text-sm text-slate-300/80">
                    Select your service, budget in ETB, project goals, and any
                    additional comments.
                  </p>
                </div>

                <div className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="scope-service"
                        className="block font-mono text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase"
                      >
                        SERVICE
                      </label>
                      <select
                        id="scope-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3.5 text-sm text-white transition-colors focus:border-[#e03131] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="scope-budget"
                        className="block font-mono text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase"
                      >
                        BUDGET (ETB)
                      </label>
                      <select
                        id="scope-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3.5 text-sm text-white transition-colors focus:border-[#e03131] focus:outline-none"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="scope-details"
                      className="block font-mono text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase"
                    >
                      PROJECT DETAILS
                    </label>
                    <textarea
                      id="scope-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe deliverables, features, or launch timeline..."
                      className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e03131] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="scope-comment"
                      className="block font-mono text-[11px] font-bold tracking-[0.2em] text-[#fb7185] uppercase"
                    >
                      COMMENT (OPTIONAL)
                    </label>
                    <input
                      id="scope-comment"
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add a quick note or comment for the team..."
                      className="mt-2.5 w-full rounded-lg border border-indigo-300/15 bg-[#060916]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#e03131] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="cursor-pointer rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-bold tracking-[0.16em] text-slate-300 uppercase transition-colors hover:text-white"
                  >
                    ← BACK
                  </button>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#e03131] px-7 py-3 font-mono text-xs font-extrabold tracking-[0.18em] text-white uppercase shadow-[0_6px_22px_rgba(224,49,49,0.45)] transition-all duration-200 hover:bg-[#ef4444]"
                  >
                    <span>REVIEW ORDER</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.form
                key="step-3"
                onSubmit={handleFinalSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-xl"
              >
                <div className="text-center">
                  <h1 className="text-2xl font-black tracking-[0.03em] uppercase sm:text-4xl">
                    <span className="text-white">CONFIRM </span>
                    <span className="text-[#e03131]">ORDER</span>
                  </h1>
                  <p className="mt-2.5 text-sm text-slate-300/80">
                    Review your details before sending to IX Technologies.
                  </p>
                </div>

                <div className="mt-8 space-y-3 rounded-xl border border-indigo-300/15 bg-[#060916]/90 p-5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-2.5">
                    <span className="font-mono text-xs text-slate-400 uppercase">
                      Name
                    </span>
                    <span className="font-semibold text-white">{name || "—"}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-2.5">
                    <span className="font-mono text-xs text-slate-400 uppercase">
                      Email
                    </span>
                    <span className="font-mono text-xs text-white">
                      {email || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/[0.07] pb-2.5">
                    <span className="font-mono text-xs text-slate-400 uppercase">
                      Service
                    </span>
                    <span className="font-semibold text-[#fb7185]">
                      {service}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-mono text-xs text-slate-400 uppercase">
                      Budget
                    </span>
                    <span className="font-mono text-xs font-semibold text-white">
                      {budget}
                    </span>
                  </div>
                  {details.trim() && (
                    <div className="border-t border-white/[0.07] pt-3">
                      <p className="font-mono text-[11px] text-slate-400 uppercase">
                        Details
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {details}
                      </p>
                    </div>
                  )}
                  {comment.trim() && (
                    <div className="border-t border-white/[0.07] pt-3">
                      <p className="font-mono text-[11px] text-[#fb7185] uppercase">
                        Comment
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {comment}
                      </p>
                    </div>
                  )}
                </div>

                {submitted && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs text-emerald-200"
                  >
                    Order prepared for{" "}
                    <span className="font-semibold text-white">{name}</span> (
                    {budget}).
                  </p>
                )}

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="cursor-pointer rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs font-bold tracking-[0.16em] text-slate-300 uppercase transition-colors hover:text-white"
                  >
                    ← BACK
                  </button>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e03131] px-7 py-3 font-mono text-xs font-extrabold tracking-[0.18em] text-white uppercase shadow-[0_6px_22px_rgba(224,49,49,0.5)] transition-all duration-200 hover:bg-[#ef4444]"
                  >
                    SUBMIT ORDER
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}