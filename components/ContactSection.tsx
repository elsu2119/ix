"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";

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

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [details, setDetails] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    service: string;
    budget: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    setSubmittedSummary({
      name: trimmedName,
      email: trimmedEmail,
      service,
      budget,
    });

    const subject = encodeURIComponent(
      `New Project Order / Inquiry: ${service} (${budget})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        company.trim() ? `Company / Organization: ${company.trim()}` : null,
        `Service: ${service}`,
        `Estimated Budget: ${budget}`,
        details.trim() ? `\nProject Details:\n${details.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    );

    window.location.href = `mailto:hello@ixtechnologies.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-20 px-6 py-24 sm:px-10 lg:px-14 lg:py-32"
    >
      {/* Section Header */}
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.28em] text-[#f43f5e] uppercase">
            START A PROJECT
          </p>

          <h2
            id="contact-heading"
            className="text-3xl font-extrabold tracking-[-0.025em] uppercase sm:text-5xl"
          >
            <span className="text-white">CONTACT </span>
            <span className="bg-gradient-to-r from-[#ef4444] via-[#f43f5e] to-[#fb7185] bg-clip-text text-transparent">
              US
            </span>
          </h2>

          <span
            aria-hidden="true"
            className="mt-4 block h-[3px] w-14 rounded-full bg-gradient-to-r from-[#ef4444] to-[#fb7185]"
          />
        </div>

        <p className="max-w-md text-[15px] leading-[1.7] text-slate-300/80">
          Ready to launch a product, redesign an interface, or scale your brand?
          Submit your order details below and our team will follow up.
        </p>
      </div>

      {/* Two-Column Contact & Order Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Info & Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-indigo-300/15 bg-gradient-to-b from-[#131c3d]/85 via-[#0d1329]/80 to-[#080c1a]/90 p-8 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md lg:col-span-5"
        >
          <div>
            <span className="inline-block rounded-md border border-[#ef4444]/35 bg-[#ef4444]/10 px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#fb7185] uppercase">
              PROJECT BRIEF &amp; ORDER
            </span>

            <h3 className="mt-5 text-xl font-extrabold tracking-[0.04em] text-white uppercase">
              LET&apos;S BUILD SOMETHING IMPACTFUL
            </h3>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-300/80">
              Share your target scope, preferred service track, and timeline. We
              turn technical and creative requirements into clear milestones.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/[0.08] pt-6 text-sm">
              <div>
                <p className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                  Direct Email
                </p>
                <a
                  href="mailto:hello@ixtechnologies.com"
                  className="mt-1 inline-block font-mono text-sm font-semibold text-white transition-colors hover:text-[#fb7185]"
                >
                  hello@ixtechnologies.com
                </a>
              </div>

              <div>
                <p className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                  Location
                </p>
                <p className="mt-1 text-slate-200">Adama, Ethiopia</p>
              </div>

              <div>
                <p className="font-mono text-[10.5px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                  Response Window
                </p>
                <p className="mt-1 text-slate-300/85">
                  Typically within 1 business day
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-mono text-[11px] leading-relaxed text-slate-300">
              Need a quick discovery call first? Jump back to{" "}
              <a
                href="#take-your-chance"
                className="font-semibold text-[#f43f5e] underline decoration-[#f43f5e]/50 underline-offset-4 hover:text-white"
              >
                Free Consultation
              </a>
              .
            </p>
          </div>
        </motion.div>

        {/* Right Make Order / Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.55,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-2xl border border-indigo-300/15 bg-gradient-to-b from-[#131c3d]/85 via-[#0d1329]/80 to-[#080c1a]/90 p-8 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md lg:col-span-7"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#ef4444] via-[#fb7185] to-transparent"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order-name"
                className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
              >
                Your Name *
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#ef4444] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-email"
                className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
              >
                Email Address *
              </label>
              <input
                id="order-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#ef4444] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-company"
                className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
              >
                Company (Optional)
              </label>
              <input
                id="order-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Organization or brand"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#ef4444] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-budget"
                className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
              >
                Estimated Budget (ETB)
              </label>
              <select
                id="order-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white transition-colors focus:border-[#ef4444] focus:outline-none"
              >
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Service Selector */}
          <div className="mt-5">
            <label
              htmlFor="order-service"
              className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
            >
              Service Required
            </label>
            <select
              id="order-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-2.5 text-sm text-white transition-colors focus:border-[#ef4444] focus:outline-none"
            >
              {SERVICE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Project Scope / Message */}
          <div className="mt-5">
            <label
              htmlFor="order-details"
              className="block font-mono text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase"
            >
              Project Goals &amp; Details
            </label>
            <textarea
              id="order-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us about your goals, key features, design references, and target launch date..."
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#060916]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#ef4444] focus:outline-none"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#e03131] px-7 py-3 font-mono text-xs font-extrabold tracking-[0.2em] text-white uppercase shadow-[0_8px_24px_rgba(224,49,49,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ef4444]"
            >
              SEND ORDER / INQUIRY
            </button>

            <span className="font-mono text-[11px] text-slate-400">
              Opens your mail app or copies brief details
            </span>
          </div>

          {submittedSummary && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4 font-mono text-xs text-emerald-200"
            >
              Order brief prepared for{" "}
              <span className="font-semibold text-white">
                {submittedSummary.name}
              </span>{" "}
              ({submittedSummary.email}) —{" "}
              <span className="text-white">{submittedSummary.service}</span> (
              {submittedSummary.budget}).
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}