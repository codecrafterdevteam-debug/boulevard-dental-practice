import { motion, useReducedMotion } from "motion/react";

/** A short hand-set arc that underlines a key word in a headline. Draws itself in on view. */
export function ArcUnderline({
  className = "",
  color = "#AE8A4E",
  width = 220,
}: {
  className?: string;
  color?: string;
  width?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <svg
      viewBox="0 0 220 20"
      width={width}
      height={Math.round((width / 220) * 20)}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M3 14.5C48 3.5 172 3.5 217 14.5"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : 0.4 }}
      />
    </svg>
  );
}

/** A shallow, full-width arc used as a section-to-section seam. */
export function ArcDivider({
  className = "",
  tone = "porcelain",
  flip = false,
}: {
  className?: string;
  tone?: "porcelain" | "ink";
  flip?: boolean;
}) {
  const fill = tone === "ink" ? "#0B1420" : "#FAF7F2";
  return (
    <div className={`relative w-full overflow-hidden leading-[0] ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 80"
        className={`w-full h-[48px] sm:h-[64px] ${flip ? "rotate-180" : ""}`}
        preserveAspectRatio="none"
      >
        <path d="M0 80 C 360 0, 1080 0, 1440 80 L1440 80 L0 80 Z" fill={fill} />
      </svg>
    </div>
  );
}

/** The curved connective path drawn behind the "Your Visit" journey steps. */
export function JourneyPath({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <svg
      viewBox="0 0 1200 120"
      className={`absolute inset-0 w-full h-full hidden lg:block ${className}`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M40 60 C 220 10, 320 110, 500 60 S 780 10, 960 60 S 1120 100, 1160 60"
        stroke="#AE8A4E"
        strokeWidth="1.5"
        strokeDasharray="1 10"
        strokeLinecap="round"
        initial={{ pathLength: reduceMotion ? 1 : 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: reduceMotion ? 0.01 : 1.4, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** Small arc glyph used as a bullet / corner mark on cards. */
export function ArcMark({ className = "", color = "#AE8A4E" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 32 12" width="24" height="9" className={className} fill="none" aria-hidden="true">
      <path d="M1 10C7 2 25 2 31 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
