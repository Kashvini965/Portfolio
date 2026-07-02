"use client";

import { motion } from "framer-motion";
import { education } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function EducationSection() {
  return (
    <section id="education" className="section-shell">
      <SectionHeading
        eyebrow="Education"
        title="Strong academic foundation in AI, data science, and disciplined learning."
        description="Education is presented as a concise timeline, with the highest-signal details surfaced for recruiters."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
                    <Icon size={24} />
                  </div>
                  <span className="rounded-lg bg-white/65 px-3 py-2 font-button text-xs font-semibold text-cornflower dark:bg-white/10">
                    {item.result}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink dark:text-white">
                  {item.institution}
                </h3>
                <p className="mt-2 text-sm font-semibold text-muted dark:text-slate-300">{item.degree}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
                  {item.period}
                </p>
                <div className="mt-5 grid gap-2">
                  {item.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-lg border border-cornflower/15 bg-white/55 px-4 py-3 text-sm text-muted dark:bg-white/5 dark:text-slate-300"
                    >
                      {note}
                    </span>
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
