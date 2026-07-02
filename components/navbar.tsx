"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { navItems, personal } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  theme: "light" | "dark";
  onThemeChange: () => void;
};

export function Navbar({ theme, onThemeChange }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const ids = useMemo(() => navItems.map((item) => item.toLowerCase()), []);

  useEffect(() => {
    const onScroll = () => {
      const current = ids.findLast((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top <= 120 : false;
      });
      if (current) setActive(current[0].toUpperCase() + current.slice(1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  const linkClass = (item: string) =>
    cn(
      "rounded-lg px-3 py-2 text-xs font-semibold text-muted transition hover:bg-cornflower/10 hover:text-ink dark:text-slate-300 dark:hover:text-white",
      active.toLowerCase() === item.toLowerCase() &&
        "bg-cornflower/12 text-ink dark:bg-white/10 dark:text-white"
    );

  return (
    <header className="fixed left-0 right-0 top-4 z-[70] px-4">
      <nav className="glass-surface mx-auto flex h-16 max-w-7xl items-center justify-between rounded-lg px-3 sm:px-4">
        <a href="#home" className="flex min-w-max items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink font-display text-lg font-bold text-white shadow-glow dark:bg-white dark:text-ink">
            KS
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-lg font-bold text-ink dark:text-white">
              Kashvini S
            </span>
            <span className="block text-[11px] font-medium text-muted dark:text-slate-300">
              AI & DS
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={linkClass(item)}>
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <Button variant="icon" size="sm" href={personal.github} target="_blank" aria-label="GitHub">
              <FaGithub size={22} className="text-cornflower" />
            </Button>
            <Button
              variant="icon"
              size="sm"
              href={personal.linkedin}
              target="_blank"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} className="text-cornflower" />
            </Button>
            <Button variant="icon" size="sm" href={`mailto:${personal.email}`} aria-label="Email">
              <FaEnvelope size={22} className="text-cornflower" />
            </Button>
          </div>
          <Button as="button" variant="icon" size="sm" onClick={onThemeChange} aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun size={22} strokeWidth={1.9} className="text-cornflower" /> : <Moon size={22} strokeWidth={1.9} className="text-cornflower" />}
          </Button>
          <Button
            as="button"
            variant="icon"
            size="sm"
            className="xl:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={20} strokeWidth={1.9} className="text-cornflower" /> : <Menu size={20} strokeWidth={1.9} className="text-cornflower" />}
          </Button>
        </div>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-surface mx-auto mt-3 grid max-w-7xl gap-1 rounded-lg p-3 xl:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={linkClass(item)}
              >
                {item}
              </a>
            ))}
            <div className="grid grid-cols-3 gap-2 pt-2 sm:hidden">
              <Button variant="secondary" size="sm" href={personal.github} target="_blank">
                <FaGithub size={20} className="text-cornflower" />
                GitHub
              </Button>
              <Button variant="secondary" size="sm" href={personal.linkedin} target="_blank">
                <FaLinkedin size={20} className="text-cornflower" />
                LinkedIn
              </Button>
              <Button variant="secondary" size="sm" href={`mailto:${personal.email}`}>
                <FaEnvelope size={20} className="text-cornflower" />
                Email
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
