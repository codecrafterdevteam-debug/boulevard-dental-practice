import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { DISPLAY_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="mb-14">
          <Eyebrow>FAQ</Eyebrow>
          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Answered honestly, before you have to ask.
          </h2>
        </FadeIn>

        <div className="border-t border-[#0B1420]/12">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <FadeIn key={i} delay={Math.min(i * 0.02, 0.2)}>
                <div className="border-b border-[#0B1420]/12">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-[16px] text-[#0B1420]" style={{ fontFamily: DISPLAY_FONT }}>
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-[#0B1420]/20"
                    >
                      <Plus className="w-3 h-3 text-[#0B1420]" />
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-[14.5px] text-[#5B6472] leading-relaxed pb-6 pr-10">{faq.a}</p>
                  </motion.div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
