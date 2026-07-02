"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-cornflower/15 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <svg viewBox="0 0 900 56" className="mb-8 h-10 w-full text-cornflower/40" aria-hidden="true">
          <path
            d="M10 34c142-31 259-31 351 0s202 31 331 0 197-31 198-31"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <g fill="currentColor">
            <ellipse cx="154" cy="24" rx="5" ry="11" transform="rotate(-30 154 24)" />
            <ellipse cx="170" cy="31" rx="4" ry="9" transform="rotate(30 170 31)" />
            <ellipse cx="728" cy="22" rx="5" ry="10" transform="rotate(36 728 22)" />
            <ellipse cx="746" cy="16" rx="4" ry="9" transform="rotate(-25 746 16)" />
          </g>
        </svg>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl font-bold text-ink dark:text-white">Kashvini S</p>
            <p className="mt-2 text-sm text-muted dark:text-slate-300">
              AI & Data Science portfolio built for intelligent software opportunities.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="icon" href={personal.github} target="_blank" aria-label="GitHub">
              <Github size={18} />
            </Button>
            <Button variant="icon" href={personal.linkedin} target="_blank" aria-label="LinkedIn">
              <Linkedin size={18} />
            </Button>
            <Button variant="icon" href={`mailto:${personal.email}`} aria-label="Email">
              <Mail size={18} />
            </Button>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-cornflower/10 pt-6 text-xs text-muted dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Kashvini S. All rights reserved.</p>
          <p>Designed with React, Next.js, TypeScript, Tailwind, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
