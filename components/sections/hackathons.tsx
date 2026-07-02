"use client";

import { motion } from "framer-motion";
import { hackathons } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function HackathonsSection() {
  return (
    <section id="hackathons" className="section-shell">
      <SectionHeading
        eyebrow="Hackathons"
        title="Fast-building experience across innovation events."
        description="Hackathons show Kashvini's ability to collaborate, prototype, pitch, and keep technical decisions moving under pressure."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {hackathons.map((event, index) => {
          const Icon = event.icon;
          return (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <GlassCard className="h-full p-6">
                <motion.div
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 4 + index * 0.4 }}
                  className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower"
                >
                  <Icon size={24} />
                </motion.div>
                <p className="mt-6 font-button text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
                  {event.tag}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink dark:text-white">
                  {event.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted dark:text-slate-300">{event.body}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
