"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Sparkles } from "lucide-react";
import { highlights, personal } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

const phrases = ["AI Engineer", "ML Explorer", "Data Science Builder", "Full Stack Developer"];

export function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhrase((current) => (current + 1) % phrases.length);
    }, 2100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="section-shell flex min-h-screen items-center pt-32 lg:pt-28"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <div className="absolute inset-x-4 top-24 h-[70%] overflow-hidden rounded-lg opacity-70">
        <Image
          src="/assets/soft-blue-floral-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-65 mix-blend-multiply dark:opacity-20 dark:mix-blend-screen"
        />
      </div>

      <div className="relative grid w-full items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 rounded-lg border border-cornflower/25 bg-white/70 px-3 py-2 text-xs font-semibold text-muted shadow-glass backdrop-blur-xl dark:bg-white/10 dark:text-slate-300">
            <Sparkles size={15} className="text-cornflower" />
            Building recruiter-ready AI software experiences
          </div>
          <p className="mt-8 font-button text-sm font-semibold uppercase tracking-[0.26em] text-cornflower">
            Hi, I&apos;m
          </p>
          <h1 className="mt-3 font-display text-6xl font-bold leading-[0.95] tracking-normal text-ink dark:text-white sm:text-7xl lg:text-8xl">
            Kashvini S
          </h1>
          <div className="mt-5 h-10 overflow-hidden text-xl font-semibold text-muted dark:text-slate-300 sm:text-2xl">
            <motion.span
              key={phrase}
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -28, opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex"
            >
              {phrases[phrase]}
            </motion.span>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-muted dark:text-slate-300 sm:text-xl">
            {personal.headline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" size="lg">
              View Projects
              <ArrowDown size={18} />
            </Button>
            <Button href={personal.resumePath} download variant="secondary" size="lg">
              <Download size={18} />
              Download Resume
            </Button>
            <Button href={personal.github} target="_blank" variant="secondary" size="lg">
              <Github size={18} />
              GitHub
            </Button>
            <Button href={personal.linkedin} target="_blank" variant="secondary" size="lg">
              <Linkedin size={18} />
              LinkedIn
            </Button>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="glass-surface rounded-lg px-4 py-4"
              >
                <div className="font-display text-3xl font-bold gradient-text">{item.value}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted dark:text-slate-300">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <GlassCard className="relative mx-auto max-w-md overflow-hidden p-4">
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-sky/35 to-transparent" />
            <div className="relative overflow-hidden rounded-lg bg-white/65 dark:bg-white/10">
              <Image
                src={personal.profileImage}
                alt="Kashvini S profile placeholder"
                width={800}
                height={1000}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="relative mt-4 grid grid-cols-[1fr_auto] items-end gap-4">
              <div>
                <p className="font-display text-2xl font-bold text-ink dark:text-white">
                  {personal.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted dark:text-slate-300">
                  ML, Data Science, Computer Vision, and full stack products.
                </p>
              </div>
              <div className="rounded-lg border border-cornflower/25 bg-white/70 px-3 py-2 text-right dark:bg-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted dark:text-slate-300">
                  Open to
                </p>
                <p className="font-button text-sm font-semibold text-cornflower">Work</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted dark:text-slate-300 md:flex"
      >
        Scroll
        <span className="flex h-9 w-6 items-start justify-center rounded-lg border border-cornflower/30 p-1">
          <motion.span
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="h-1.5 w-1.5 rounded-full bg-cornflower"
          />
        </span>
      </motion.a>
    </section>
  );
}
