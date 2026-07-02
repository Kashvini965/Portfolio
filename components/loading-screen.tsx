"use client";

import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-white dark:bg-navy"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.9, ease: "linear" }}
          className="mx-auto h-16 w-16 rounded-lg border border-cornflower/30 bg-white/70 shadow-glow dark:bg-white/10"
        >
          <div className="flex h-full items-center justify-center font-display text-2xl font-bold gradient-text">
            KS
          </div>
        </motion.div>
        <p className="mt-5 font-button text-xs font-semibold uppercase tracking-[0.28em] text-cornflower">
          Loading intelligence
        </p>
      </motion.div>
    </motion.div>
  );
}
