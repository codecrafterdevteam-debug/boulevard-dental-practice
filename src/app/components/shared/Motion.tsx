import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const dirs = {
    up: { y: 24, x: 0 },
    left: { y: 0, x: -24 },
    right: { y: 0, x: 24 },
    none: { y: 0, x: 0 },
  };
  const offset = reduceMotion ? { y: 0, x: 0 } : dirs[direction];
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, ...offset }}
      transition={{ duration: reduceMotion ? 0.01 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setVal(end);
      return;
    }
    let start = 0;
    let cancelled = false;
    let rafId: number;
    const step = (ts: number) => {
      if (cancelled) return;
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1500, 1);
      setVal(Math.round(p * end));
      if (p < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [inView, end, reduceMotion]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

