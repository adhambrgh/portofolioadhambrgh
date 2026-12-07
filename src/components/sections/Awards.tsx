"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Trophy, X, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import type { toAward } from "@/lib/awards";

type Award = ReturnType<typeof toAward>;

export function Awards({ awards, heading }: { awards: Award[]; heading: string }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  if (awards.length === 0) return null;

  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.5, ease: "easeOut" as const } },
  };

  return (
    <section id="awards" className="section-padding bg-background" aria-labelledby="awards-heading">
      <div className="container-wide">
        <SectionHeader label="AWARDS" id="awards" heading={heading} />

        <ol className="relative space-y-10 md:space-y-0" aria-label="Penghargaan">
          {/* garis timeline vertikal */}
          <span
            aria-hidden
            className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2"
          />

          {awards.map((award, index) => {
            const rightSide = index % 2 === 1;
            return (
              <li key={award.id} className="relative md:grid md:grid-cols-2 md:gap-16">
                {/* penanda di garis */}
                <span
                  aria-hidden
                  className="absolute left-4 top-2 z-10 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-card text-accent md:left-1/2"
                >
                  <Trophy size={15} strokeWidth={1.75} />
                </span>

                <motion.div
                  variants={item}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className={cn(
                    "ml-12 md:ml-0",
                    rightSide ? "md:col-start-2 md:pl-4" : "md:col-start-1 md:pr-4 md:text-right",
                    "md:py-8",
                  )}
                >
                  <p className="font-sans text-sm tabular-nums text-muted">{award.year}</p>
                  <h3 className="mt-1 font-sans text-xl font-semibold text-foreground md:text-2xl">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{award.issuer}</p>
                  {award.description && (
                    <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-secondary md:ml-auto">
                      {award.description}
                    </p>
                  )}
                  {award.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setActive({ src: award.imageUrl!, alt: `Badge ${award.title}` })}
                      className={cn(
                        "mt-4 inline-block cursor-zoom-in overflow-hidden border border-border bg-muted/20 focus-ring",
                        rightSide ? "" : "md:ml-auto",
                      )}
                      aria-label={`Perbesar badge ${award.title}`}
                    >
                      <Image
                        src={award.imageUrl}
                        alt={`Badge ${award.title}`}
                        width={640}
                        height={480}
                        className="h-72 w-auto object-contain md:h-80"
                        unoptimized
                      />
                    </button>
                  )}
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar penghargaan"
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            autoFocus
            onClick={() => setActive(null)}
            aria-label="Tutup pratinjau"
            className="absolute right-4 top-4 flex size-10 items-center justify-center border border-background/30 bg-background/10 text-background hover:bg-background/20 focus-ring"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
          <a
            href={active.src}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute left-4 top-4 flex items-center gap-2 border border-background/30 bg-background/10 px-3 py-2 text-sm text-background hover:bg-background/20 focus-ring"
          >
            <ExternalLink size={16} strokeWidth={1.75} /> Buka gambar penuh
          </a>
          <div onClick={(e) => e.stopPropagation()} className="max-h-[92vh] max-w-[95vw]">
            <Image
              src={active.src}
              alt={active.alt}
              width={1600}
              height={1200}
              className="max-h-[92vh] w-auto object-contain"
              unoptimized
            />
          </div>
        </div>
      )}
    </section>
  );
}
