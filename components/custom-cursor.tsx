"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Spark = {
  id: number;
  x: number;
  y: number;
};

const TIP_OFFSET = { x: 4, y: 3 };

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 24, stiffness: 320 });
  const smoothY = useSpring(cursorY, { damping: 24, stiffness: 320 });
  const [hovering, setHovering] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    let sparkId = 0;
    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX - TIP_OFFSET.x);
      cursorY.set(event.clientY - TIP_OFFSET.y);

      if (sparkId % 9 === 0) {
        const id = sparkId;
        setSparks((current) => [...current.slice(-6), { id, x: event.clientX, y: event.clientY }]);
        window.setTimeout(() => {
          setSparks((current) => current.filter((spark) => spark.id !== id));
        }, 620);
      }
      sparkId += 1;
    };

    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, input, textarea, [role='button']")));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] hidden md:block">
      <motion.div
        style={{ x: smoothX, y: smoothY, originX: 0, originY: 0 }}
        animate={{ scale: hovering ? 1.28 : 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 380 }}
        className="relative"
      >
        <svg
          width="26"
          height="30"
          viewBox="0 0 26 30"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_0_10px_rgba(122,167,255,0.55)] dark:drop-shadow-[0_0_12px_rgba(135,206,250,0.45)]"
        >
          <defs>
            <linearGradient id="cursor-arrow" x1="4" y1="3" x2="22" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7AA7FF" />
              <stop stopColor="#87CEFA" offset="0.55" />
              <stop stopColor="#EAE8FF" offset="1" />
            </linearGradient>
          </defs>
          <path
            d="M4 3v17.5l6.2-5.4 3.8 8.6 2.8-1.2-3.6-7.4H20L4 3z"
            fill="url(#cursor-arrow)"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute left-[3px] top-[2px] h-1 w-1 rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
      </motion.div>

      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          initial={{ opacity: 0.75, scale: 1, x: spark.x - 3, y: spark.y - 3, rotate: 0 }}
          animate={{ opacity: 0, scale: 0.2, y: spark.y - 18, rotate: 45 }}
          transition={{ duration: 0.58, ease: "easeOut" }}
          className="fixed h-1.5 w-1.5 rotate-45 rounded-[1px] bg-cornflower shadow-[0_0_8px_rgba(122,167,255,0.7)]"
        />
      ))}
    </div>
  );
}
