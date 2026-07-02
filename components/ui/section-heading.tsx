"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="font-button text-xs font-semibold uppercase tracking-[0.24em] text-cornflower">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-ink dark:text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-muted dark:text-slate-300 sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
