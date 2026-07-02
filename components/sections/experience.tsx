"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading
        eyebrow="Experience"
        title="Practical data science exposure with production-minded learning."
        description="The internship experience emphasizes machine learning foundations, Python tooling, and applied data analysis workflows."
      />

      <div className="mx-auto max-w-4xl">
        {experience.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="relative pl-0 sm:pl-14"
            >
              <span className="absolute left-0 top-8 hidden h-11 w-11 items-center justify-center rounded-lg border border-cornflower/25 bg-white text-cornflower shadow-glow dark:bg-navy sm:flex">
                <Icon size={22} />
              </span>
              <GlassCard className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-button text-xs font-semibold uppercase tracking-[0.22em] text-cornflower">
                      {item.period}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold text-ink dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-base font-semibold text-muted dark:text-slate-300">
                      {item.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    {item.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-cornflower/10 px-3 py-1.5 text-xs font-semibold text-cornflower"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid gap-3">
                  {item.points.map((point) => (
                    <div key={point} className="rounded-lg border border-cornflower/15 bg-white/55 p-4 text-sm leading-7 text-muted dark:bg-white/5 dark:text-slate-300">
                      {point}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
