"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * A soft "ink spotlight" that follows the cursor — drawn on a
 * fixed, pointer-events-none overlay so it never blocks interaction.
 * Hidden on touch / small screens.
 */
export function SpotlightCursor() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: fine)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[60] mix-blend-multiply"
      style={{
        left: sx,
        top: sy,
        x: "-50%",
        y: "-50%",
      }}
    >
      <div
        className="h-72 w-72 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(160,28,20,0.10) 0%, rgba(160,28,20,0.05) 35%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
