"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechTagList } from "@/components/ui/TechTag";
import { AboutPortrait } from "@/components/ui/AboutPortrait";
import { SkillBar } from "@/components/ui/SkillBar";
import type { AboutInput } from "@/lib/about";
import type { SkillInput } from "@/lib/skills";

export function About({ about, skills }: { about: AboutInput; skills: SkillInput[] }) {
  const interests = about.interests;
  return (
    <section
      id="about"
      className="section-padding bg-card"
      aria-labelledby="about-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="ABOUT"
          id="about"
          heading={about.heading}
        />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <AboutPortrait src={about.portraitUrl ?? "/images/about/portrait.png"} alt="Adham Baarigh" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            <div className="space-y-6 text-secondary leading-relaxed">
              {about.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-10 space-y-5">
              {skills.map((bar) => (
                <SkillBar key={bar.id} label={bar.name} value={bar.barValue} color={bar.color} />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div>
              <h3 className="font-sans font-medium text-lg text-foreground mb-4">
                Development Interests
              </h3>
              <ul className="space-y-3" role="list">
                {interests.map((interest, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 + index * 0.05 }}
                    className="flex items-start gap-3 text-secondary leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                    <span>{interest}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            <div>
              <h3 className="font-sans font-medium text-lg text-foreground mb-4">
                Technology Focus
              </h3>
              <div className="space-y-6">
                {skills.map((category, catIndex) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 + catIndex * 0.05 }}
                  >
                    <h4 className="font-sans font-medium text-sm uppercase tracking-wider text-muted mb-3">
                      {category.name}
                    </h4>
                    <TechTagList
                      tags={category.skills}
                      variant="outline"
                      size="sm"
                      maxVisible={8}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}