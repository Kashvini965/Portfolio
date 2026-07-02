"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const petals = Array.from({ length: 13 }, (_, index) => ({
  id: index,
  left: `${(index * 17 + 9) % 100}%`,
  delay: `${index * 1.9}s`,
  duration: `${17 + (index % 5) * 2}s`,
  scale: 0.6 + (index % 4) * 0.14
}));

export function AnimatedBackground() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -160]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 top-0 h-[680px] bg-[length:180%_180%] bg-mesh-light opacity-90 animate-shimmer dark:bg-mesh-dark"
      />
      <Image
        src="/assets/soft-blue-floral-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-18 mix-blend-multiply dark:opacity-10 dark:mix-blend-screen"
        priority
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.7),rgba(247,251,255,.3)_45%,rgba(234,232,255,.32))] dark:bg-[linear-gradient(115deg,rgba(7,17,31,.75),rgba(11,23,39,.5)_45%,rgba(122,167,255,.12))]" />
      <div className="absolute left-0 top-0 h-72 w-full bg-gradient-to-b from-white/75 to-transparent dark:from-navy/80" />
      <svg className="absolute -left-12 top-28 h-64 w-64 opacity-50 dark:opacity-30" viewBox="0 0 260 260">
        <path className="floral-stroke" d="M42 214c54-42 83-91 88-148" />
        <path className="floral-stroke" d="M112 118c-24-20-43-24-58-12M127 84c16-24 37-35 64-33" />
        <g fill="#87CEFA" opacity=".45">
          <ellipse cx="56" cy="109" rx="8" ry="17" transform="rotate(-44 56 109)" />
          <ellipse cx="188" cy="51" rx="9" ry="18" transform="rotate(42 188 51)" />
          <ellipse cx="130" cy="83" rx="7" ry="15" transform="rotate(-12 130 83)" />
        </g>
      </svg>
      <svg className="absolute -right-10 bottom-16 h-72 w-72 opacity-45 dark:opacity-25" viewBox="0 0 280 280">
        <path className="floral-stroke" d="M224 44c-65 40-103 91-116 154" />
        <path className="floral-stroke" d="M128 154c24 22 53 33 86 33M146 112c-21-11-38-29-50-55" />
        <g fill="#7AA7FF" opacity=".42">
          <ellipse cx="213" cy="188" rx="9" ry="18" transform="rotate(72 213 188)" />
          <ellipse cx="98" cy="57" rx="8" ry="16" transform="rotate(-28 98 57)" />
          <ellipse cx="144" cy="113" rx="7" ry="15" transform="rotate(20 144 113)" />
        </g>
      </svg>
      <div className="absolute inset-0">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="absolute top-[-8vh] h-3 w-2 rounded-[50%] bg-sky/50 shadow-[0_0_16px_rgba(135,206,250,.45)] animate-petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              transform: `scale(${petal.scale})`
            }}
          />
        ))}
      </div>
    </div>
  );
}
