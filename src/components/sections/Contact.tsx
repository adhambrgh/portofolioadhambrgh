"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const contactLinks = [
  {
    label: "Email",
    href: "mailto:adham.baarigh@example.com",
    description: "Best for project inquiries",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/adhambrgh",
    description: "View my code and contributions",
    external: true,
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/adhambrgh",
    description: "Behind the scenes & updates",
    external: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth="2" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" />
      </svg>
    ),
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export function Contact() {
  const reduced = useReducedMotion();

  return (
    <section
      id="contact"
      className="section-padding bg-background"
      aria-labelledby="contact-heading"
    >
      <div className="container-wide">
        <motion.div
          className="grid gap-12 border-t border-border pt-12 md:pt-16 lg:grid-cols-12 lg:gap-16"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* kiri: pernyataan editorial */}
          <div className="lg:col-span-7">
            <motion.p variants={item} className="section-label">
              GET IN TOUCH
            </motion.p>

            <motion.h2
              variants={item}
              id="contact-heading"
              className="mt-5 font-serif text-balance font-medium leading-[1.15] text-foreground"
              style={{ fontSize: "clamp(2.25rem, 1.6rem + 3.2vw, 4.5rem)" }}
            >
              Have something in mind? Let&apos;s create it.
            </motion.h2>

            <motion.p
              variants={item}
              className="mt-6 max-w-md text-secondary leading-relaxed"
            >
              I&apos;m open to freelance work, collaborations, and conversations
              about building thoughtful digital products.
            </motion.p>

            <motion.div variants={item} className="mt-10">
              <a
                href="mailto:adham.baarigh@example.com?subject=Project Inquiry&body=Hi Adham,%0D%0A%0D%0AI'd like to discuss a project with you...%0D%0A%0D%0ABest regards,"
                className="group inline-flex items-center gap-3 font-sans text-base font-medium text-foreground transition-colors hover:text-accent focus-ring"
              >
                <span className="border-b border-foreground/30 pb-0.5 transition-colors group-hover:border-accent">
                  Start a conversation
                </span>
                <svg
                  className="size-4 transition-transform duration-base ease-out group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </motion.div>

            <motion.p variants={item} className="mt-8 text-sm text-muted">
              I typically respond within 24–48 hours.
            </motion.p>
          </div>

          {/* kanan: daftar kontak sebagai baris editorial */}
          <motion.ul
            variants={container}
            role="list"
            aria-label="Contact methods"
            className="border-t border-border lg:col-span-5 lg:self-end lg:border-t-0"
          >
            {contactLinks.map((contact, index) => (
              <motion.li key={contact.label} variants={item} className="border-b border-border">
                <a
                  href={contact.href}
                  target={contact.external ? "_blank" : undefined}
                  rel={contact.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-6 py-6 transition-colors focus-ring"
                  aria-label={`${contact.label}${contact.external ? " (opens in new tab)" : ""}`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span aria-hidden="true" className="shrink-0 text-secondary transition-colors group-hover:text-accent">
                      {contact.icon}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-sans text-xs tabular-nums text-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-lg font-medium text-foreground transition-colors group-hover:text-accent">
                        {contact.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-secondary">
                        {contact.description}
                      </span>
                    </span>
                  </span>

                  <svg
                    className={cn(
                      "size-5 shrink-0 text-secondary transition-all duration-base ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                    )}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17 17 7M17 7H8m9 0v9" />
                  </svg>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}