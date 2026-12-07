"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { toApproach } from "@/lib/approachInput";

type ApproachStep = ReturnType<typeof toApproach>;

/** Ikon garis monokrom; maknanya sudah dibawa judul, jadi aria-hidden. */
function StepIcon({ name, className }: { name: string; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "design":
      return (
        <svg {...common}>
          <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
          <path d="m14 6 4 4" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...common}>
          <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
          <path d="M9 14 4 9l4-1 3 3" />
          <path d="M15 5c3-1 4-1 4-1s0 1-1 4c-.8 2.4-3 5-6 6l-3-3c1-3 3.6-5.2 6-6Z" />
          <circle cx="15" cy="9" r="1.4" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.6" fill="currentColor" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m4 12 5 5L20 6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M5 19 19 5M19 5h-6M19 5v6" />
        </svg>
      );
  }
}

export function Approach({ heading, steps }: { heading: string; steps: ApproachStep[] }) {
  const reduced = useReducedMotion();

  if (steps.length === 0) return null;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : 0.08 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.4, ease: "easeOut" as const } },
  };

  return (
    <section
      id="approach"
      className="section-padding bg-card"
      aria-labelledby="approach-heading"
    >
      <div className="container-wide">
        <SectionHeader label="MY APPROACH" id="approach" heading={heading} />

        <motion.div
          className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          role="list"
          aria-label="Development approach steps"
        >
          {steps.map((step, index) => (
            <motion.article
              key={step.id}
              variants={item}
              className="group relative flex flex-col items-center text-center"
              role="listitem"
            >
              <span aria-hidden="true" className="font-sans text-sm tabular-nums text-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>

              <motion.span
                className="mt-4 flex size-16 items-center justify-center rounded-full border border-border bg-card transition-all duration-base group-hover:border-accent hover:shadow-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <StepIcon
                  name={step.icon}
                  className="size-7 text-foreground transition-colors duration-base group-hover:text-accent"
                />
              </motion.span>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-16 hidden border-t border-dashed border-border lg:block"
                  style={{ left: "calc(50% + 2rem + 12px)", width: "calc(100% - 4rem - 24px)" }}
                />
              )}

              <h3 className="mt-5 font-sans text-xl font-semibold text-foreground md:text-2xl">
                {step.title}
              </h3>

              <motion.p
                className="mt-3 max-w-[26ch] text-base leading-relaxed text-secondary"
                whileHover={{ color: "#20211F" }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {step.description}
              </motion.p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
