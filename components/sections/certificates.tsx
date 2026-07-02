"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function CertificatesSection() {
  return (
    <section id="certificates" className="section-shell">
      <SectionHeading
        eyebrow="Certificates"
        title="Verified learning across AI-adjacent fundamentals and developer practice."
        description="The gallery presents NPTEL and Infosys Springboard credentials in a polished, scan-friendly format."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certificate, index) => {
          const Icon = certificate.icon;
          return (
            <motion.div
              key={`${certificate.name}-${certificate.detail}`}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <GlassCard className="relative h-full overflow-hidden p-6">
                <div className="absolute right-4 top-4 rounded-lg bg-gradient-to-r from-sky to-cornflower px-3 py-1.5 font-button text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-glow">
                  {certificate.ribbon}
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
                  <Icon size={24} />
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold text-ink dark:text-white">
                  {certificate.name}
                </h3>
                <p className="mt-2 text-base font-semibold text-muted dark:text-slate-300">
                  {certificate.detail}
                </p>
                <div className="mt-6 h-1.5 overflow-hidden rounded-lg bg-cornflower/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${72 + (index % 4) * 6}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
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
