"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Modern dual-element cursor — the "Awwwards" style:
 *
 *   • A small solid dot that tracks the pointer 1:1 (precise, no lag).
 *   • A larger outlined ring that trails behind with spring physics.
 *   • On hover over interactive elements ([data-cursor], a, button,
 *     input, textarea, [role=button]) the ring grows + fills, and the
 *     dot scales down — a clear "you can click this" affordance.
 *   • On mousedown the ring contracts for a press feedback.
 *
 * The native OS cursor is hidden on fine-pointer devices (restored on
 * touch / coarse pointers, where this component returns null).
 *
 * Drawn on pointer-events-none overlays so it never blocks interaction.
 */
export function SpotlightCursor() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: fine)").matches;
  });
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Dot: follows the pointer exactly (no spring).
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  // Ring: trails with a soft spring for the "lag" effect.
  const ringX = useSpring(dotX, { stiffness: 350, damping: 28, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 350, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor], label, summary'
      );
      setHovering(!!interactive);
    };

    const down = () => setPressing(true);
    const up = () => setPressing(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", down, { passive: true });
    window.addEventListener("mouseup", up, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, [enabled, dotX, dotY, visible]);

  // Hide the native cursor on fine-pointer devices.
  useEffect(() => {
    if (!enabled) return;
    const prev = document.documentElement.style.cursor;
    document.documentElement.style.cursor = "none";
    return () => {
      document.documentElement.style.cursor = prev;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[70] top-0 left-0"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full border-2"
          animate={{
            width: hovering ? 56 : 34,
            height: hovering ? 56 : 34,
            borderColor: hovering
              ? "rgba(160,28,20,0.9)"
              : "rgba(26,23,20,0.45)",
            backgroundColor: hovering
              ? "rgba(160,28,20,0.10)"
              : "rgba(160,28,20,0)",
            scale: pressing ? 0.82 : 1,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{ borderWidth: 2 }}
        />
      </motion.div>

      {/* Precise dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[71] top-0 left-0"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      >
        <motion.div
          className="rounded-full bg-news-red"
          animate={{
            width: hovering ? 6 : 8,
            height: hovering ? 6 : 8,
            scale: pressing ? 1.4 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        />
      </motion.div>
    </>
  );
}
