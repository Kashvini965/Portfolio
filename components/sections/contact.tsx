"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { personal } from "@/data/portfolio";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  const contacts = useMemo(
    () => [
      { label: "Email", value: personal.email, icon: Mail, href: `mailto:${personal.email}` },
      { label: "Phone", value: personal.phone, icon: Phone, href: `tel:${personal.phone.replace(/\s+/g, "")}` },
      { label: "LinkedIn", value: "kashvini-saravanavel", icon: Linkedin, href: personal.linkedin },
      { label: "GitHub", value: "Kashvini965", icon: Github, href: personal.github },
      { label: "Location", value: personal.location, icon: MapPin, href: "" }
    ],
    []
  );


  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        eyebrow="Contact"
        title="A clear path for recruiters, collaborators, and AI teams."
        description="Reach out directly using the contact details below. I respond quickly to inquiries and collaboration requests."
      />

      <div className="grid gap-6 lg:grid-cols-1">
        <div className="grid gap-3">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            const content = (
              <GlassCard className="flex items-center gap-4 p-4 transition hover:-translate-y-1 hover:shadow-glow">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cornflower/12 text-cornflower">
                  <Icon size={21} />
                </div>
                <div className="min-w-0">
                  <p className="font-button text-xs font-semibold uppercase tracking-[0.18em] text-cornflower">
                    {contact.label}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-ink dark:text-white">{contact.value}</p>
                </div>
              </GlassCard>
            );

            return (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                {contact.href ? (
                  <a href={contact.href} target={contact.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
