"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow="Skills"
        title="A balanced stack for AI products and data-driven software."
        description="The portfolio highlights Kashvini's programming, ML, frameworks, tools, soft skills, and multilingual communication strengths."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <GlassCard className="h-full p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
                    <Icon size={24} />
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-cornflower/35 to-transparent" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-ink dark:text-white">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.035 }}
                      className="rounded-lg border border-cornflower/20 bg-white/65 px-3 py-2 text-sm font-medium text-muted backdrop-blur dark:bg-white/10 dark:text-slate-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
                <div className="mt-6 h-2 overflow-hidden rounded-lg bg-cornflower/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${74 + (index % 3) * 7}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.15 }}
                    className="h-full rounded-lg bg-gradient-to-r from-sky to-cornflower"
                  />
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
