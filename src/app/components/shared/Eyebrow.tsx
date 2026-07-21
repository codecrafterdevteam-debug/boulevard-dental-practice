/**
 * Small uppercase label used above section headings.
 * Extracted from 9 duplicated inline instances found during the QA pass.
 * Uses a darkened brass (#82673A, 4.97:1 on porcelain) instead of the
 * decorative brass (#AE8A4E, 3.0:1 — fails WCAG AA for text) used elsewhere
 * for icons and dark backgrounds.
 */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`text-[11px] font-semibold tracking-[0.2em] uppercase mb-4 ${
        tone === "dark" ? "text-[#AE8A4E]" : "text-[#82673A]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
