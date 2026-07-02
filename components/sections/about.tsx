"use client";

import { motion } from "framer-motion";
import { BrainCircuit, CheckCircle2, Sparkles } from "lucide-react";
import { aboutTimeline, personal } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="About"
        title="An AI & DS learner with a product builder's mindset."
        description="Kashvini combines a strong academic base with hands-on curiosity across machine learning, data science, computer vision, and full stack software."
      />

      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.65 }}
        >
          <GlassCard className="h-full p-6 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
              <BrainCircuit size={24} />
            </div>
            <h3 className="mt-7 font-display text-3xl font-bold leading-tight text-ink dark:text-white">
              Building intelligence that feels useful, clear, and human.
            </h3>
            <p className="mt-5 text-base leading-8 text-muted dark:text-slate-300">
              {personal.summary}
            </p>
            <div className="mt-7 grid gap-3">
              {[
                "Problem solver with practical ML curiosity",
                "Continuous learner and technology explorer",
                "Comfortable moving between data, code, and user experience"
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-muted dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-cornflower" size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-8 left-4 top-8 hidden w-px bg-gradient-to-b from-transparent via-cornflower/45 to-transparent sm:block" />
          <div className="grid gap-4">
            {aboutTimeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative sm:pl-12"
              >
                <span className="absolute left-0 top-7 hidden h-8 w-8 items-center justify-center rounded-lg border border-cornflower/30 bg-white text-cornflower shadow-glow dark:bg-navy sm:flex">
                  <Sparkles size={15} />
                </span>
                <GlassCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-ink dark:text-white">
                      {item.title}
                    </h3>
                    <span className="rounded-lg bg-cornflower/10 px-3 py-1 font-button text-xs font-semibold text-cornflower">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">{item.body}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
