"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { HeroInput } from "@/lib/hero";

export function Hero({ hero }: { hero: HeroInput }) {
  const headingWords = hero.heading.trim().split(" ");
  const headingLast = headingWords.length > 1 ? headingWords.pop()! : null;
  const headingLead = headingWords.join(" ");
  // grid = stretch: kolom kanan harus setinggi section, satu-satunya induk sticky di rantai badge
  return (
    <section
      id="hero"
      className="min-h-screen container-wide grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-28 md:pt-32 pb-20 md:pb-32"
      aria-labelledby="hero-heading"
    >
          <div className="relative z-10 flex flex-col justify-start pt-8 lg:pt-16 lg:pr-8">
            {/* header baris: index + label + hairline, membaca seperti kepala spec sheet */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </motion.div>

            <motion.h1
              id="hero-heading"
              className="section-heading mt-6 max-w-xl text-balance leading-[1.05]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              {headingLead}{headingLast ? " " : ""}
              {headingLast && <em className="italic text-accent">{headingLast}</em>}
            </motion.h1>

            <motion.p
              className="mt-6 md:mt-8 text-base md:text-lg text-secondary leading-relaxed max-w-[28rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            >
              {hero.subheading}
            </motion.p>

            {/* meta spec: label/value, mengisi data pemilik badge di kolom kanan */}
            <dl className="mt-10 border-t border-border pt-6 grid gap-y-3">
              {[
                { label: hero.roleLabel, value: hero.roleValue },
                { label: hero.baseLabel, value: hero.baseValue },
                { label: hero.statusLabel, value: hero.statusValue, dot: true },
              ].map((row, i) => (
                <motion.div
                  key={row.label}
                  className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 + i * 0.05 }}
                >
                  <dt className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-muted">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {row.dot ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        {row.value}
                      </span>
                    ) : (
                      row.value
                    )}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.55 }}
            >
              <Link
                href={hero.ctaPrimaryHref}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold bg-foreground text-background hover:opacity-90 active:opacity-80 transition-colors focus-ring rounded-none"
              >
                {hero.ctaPrimaryLabel}
              </Link>
              <Link
                href={hero.ctaSecondaryHref}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium bg-transparent text-foreground border border-border hover:bg-card-hover hover:border-border-hover transition-colors focus-ring rounded-none"
              >
                {hero.ctaSecondaryLabel}
              </Link>
            </motion.div>
          </div>

          {/* tanpa scale: ancestor ber-transform mematahkan posisi rig fixed */}
          <motion.div
            className="relative lg:pl-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            {/* cart label lepas dari badge: tidak ikut sticky, selalu di bawah kolom */}
            <motion.div
              className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 text-right opacity-60"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 0.6, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
              aria-hidden="true"
            >
              <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-widest text-secondary leading-tight">
                DESIGN / DEVELOP / CREATE
              </p>
            </motion.div>

            {/* gambar terpotong tinggi sd. kartu; di lg diberi ruang lebih supaya kartu bisa besar.
                overflow-visible: kartu yang ditarik keluar kolom tidak boleh terpotong */}
            <div className="h-auto lg:h-[105svh] overflow-visible">
              <div className="max-w-md mx-auto lg:max-w-md pt-8 lg:-mt-20">
                <ImagePlaceholder name="Adham Baarigh" role="Software Engineer" className="rounded-none" />
              </div>
            </div>
          </motion.div>

      </section>
  );
}