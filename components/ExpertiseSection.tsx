"use client";

import { motion } from "motion/react";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

const SOFTWARE_SERVICES: ServiceItem[] = [
  {
    id: "services-mobile-app",
    number: "01.",
    title: "MOBILE APP",
    description:
      "Innovative mobile solutions for iOS and Android, focusing on seamless performance and user engagement.",
  },
  {
    id: "services-web-application",
    number: "02.",
    title: "WEB APPLICATION",
    description:
      "High-end web systems built with scalability and speed in mind, using the latest technologies.",
  },
  {
    id: "services-ecommerce",
    number: "03.",
    title: "E-COMMERCE",
    description:
      "Complete shopping experiences that turn visitors into loyal customers with secure and smooth interfaces.",
  },
  {
    id: "services-erp",
    number: "04.",
    title: "ERP",
    description:
      "Robust Enterprise Resource Planning solutions to streamline your business processes and data management.",
  },
];

const GRAPHICS_SERVICES: ServiceItem[] = [
  {
    id: "services-ui-ux-design",
    number: "05.",
    title: "UI / UX DESIGN",
    description:
      "User-centric designs that are not only visually stunning but also intuitively functional.",
  },
  {
    id: "services-web-design",
    number: "06.",
    title: "WEB DESIGN",
    description:
      "Captivating and responsive website layouts tailored to reflect your brand's unique identity.",
  },
];

const MARKETING_SERVICES: ServiceItem[] = [
  {
    id: "services-google-ads",
    number: "07.",
    title: "GOOGLE ADS",
    description:
      "Strategic advertising campaigns designed to boost visibility and maximize your return on investment.",
  },
  {
    id: "services-branding",
    number: "08.",
    title: "BRANDING",
    description:
      "Developing cohesive and memorable brand identities that resonate with your target audience.",
  },
  {
    id: "services-social-media",
    number: "09.",
    title: "SOCIAL MEDIA",
    description:
      "Dynamic social media management to grow your community and strengthen your online presence.",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex min-h-[250px] scroll-mt-28 flex-col items-center justify-center overflow-hidden rounded-xl border border-indigo-300/15 bg-gradient-to-b from-[#131c3d]/85 via-[#0d1329]/80 to-[#080c1a]/90 px-8 py-12 text-center shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4444]/50 hover:from-[#1b1638]/90 hover:via-[#14102b]/85 hover:to-[#0c091a]/95 hover:shadow-[0_18px_45px_rgba(225,29,42,0.18)]"
    >
      {/* Top subtle specular highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      {/* Oversized Watermark Numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 -bottom-6 text-[7.5rem] leading-none font-black tracking-tighter text-indigo-200/[0.05] select-none transition-colors duration-300 group-hover:text-[#ef4444]/[0.12]"
      >
        {service.number}
      </span>

      <h4 className="relative z-10 text-sm font-extrabold tracking-[0.22em] text-white uppercase sm:text-base">
        {service.title}
      </h4>

      <p className="relative z-10 mt-4 max-w-xs text-sm leading-relaxed text-slate-300/80 transition-colors duration-300 group-hover:text-slate-200">
        {service.description}
      </p>
    </motion.article>
  );
}

export default function ExpertiseSection() {
  return (
    <section
      id="service"
      className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 sm:px-10 lg:px-14"
    >
      {/* Section Header */}
      <div className="mb-12">
        <p className="mb-3 text-xs font-bold tracking-[0.34em] text-[#f43f5e] uppercase">
          EXPLORATION
        </p>

        <h2 className="text-3xl font-extrabold tracking-[0.04em] uppercase sm:text-5xl">
          <span className="text-white">AREA OF </span>
          <span className="bg-gradient-to-r from-[#ef4444] via-[#f43f5e] to-[#fb7185] bg-clip-text text-transparent">
            EXPERTISE
          </span>
        </h2>
      </div>

      {/* SOFTWARE Category */}
      <div className="mb-8 inline-block">
        <h3 className="text-lg font-extrabold tracking-[0.16em] text-white uppercase sm:text-xl">
          SOFTWARE
        </h3>
        <span
          aria-hidden="true"
          className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ef4444] to-[#fb7185]"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SOFTWARE_SERVICES.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>

      {/* Centered GRAPHICS Category */}
      <div className="mt-20 mb-10 flex flex-col items-center text-center">
        <h3 className="text-lg font-extrabold tracking-[0.16em] text-white uppercase sm:text-xl">
          GRAPHICS
        </h3>
        <span
          aria-hidden="true"
          className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ef4444] to-[#fb7185]"
        />
      </div>

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {GRAPHICS_SERVICES.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>

      {/* MARKETING Category */}
      <div className="mt-20 mb-8 inline-block">
        <h3 className="text-lg font-extrabold tracking-[0.16em] text-white uppercase sm:text-xl">
          MARKETING
        </h3>
        <span
          aria-hidden="true"
          className="mt-2.5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-[#ef4444] to-[#fb7185]"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MARKETING_SERVICES.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}