"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandMark } from "./BrandLogo";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem("nb_preloader_done");
    if (!shown) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("nb_preloader_done", "1");
      }, 280);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090B0D] pointer-events-none"
        >
          <div className="flex flex-col items-center gap-3">
            <BrandMark className="w-12 h-12" />
            <p className="text-xs font-bold tracking-[0.26em] text-white uppercase">
              NB <span className="text-emerald-400">INNOVATION</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
