import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar } from "lucide-react";
import { serviceCategories } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

export function TreatmentDirectory({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState(serviceCategories[0].id);
  const category = serviceCategories.find((c) => c.id === active)!;

  return (
    <section id="treatments" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-2xl mb-14">
          <Eyebrow>
            Treatment Directory
          </Eyebrow>
          <h2
            className="text-[34px] sm:text-[44px] text-[#0B1420] leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Everything under one roof, nothing pushed on you.
          </h2>
          <p className="text-[16px] text-[#5B6472] leading-relaxed">
            Five categories, twenty procedures — organised the way a treatment plan actually gets built, not as a wall of icons.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="flex flex-wrap gap-2 mb-10 border-b border-[#0B1420]/10 pb-1">
          {serviceCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`relative px-4 py-3 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                active === c.id ? "text-[#0B1420]" : "text-[#5B6472] hover:text-[#0B1420]"
              }`}
            >
              {c.label}
              {active === c.id && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute left-0 right-0 -bottom-[5px] h-[2px] bg-[#0E4F49]"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          ))}
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[14.5px] text-[#5B6472] italic mb-8 max-w-lg" style={{ fontFamily: DISPLAY_FONT }}>
              {category.tagline}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0B1420]/8 rounded-2xl overflow-hidden">
              {category.services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="group bg-[#FAF7F2] hover:bg-white p-7 transition-colors">
                    <div className="flex items-center justify-between mb-6">
                      <Icon className="w-5 h-5 text-[#0E4F49]" strokeWidth={1.5} />
                      <span className="text-[10px] text-[#5B6472]/50" style={{ fontFamily: MONO_FONT }}>
                        {category.id}
                      </span>
                    </div>
                    <h3 className="font-medium text-[15px] text-[#0B1420] mb-2" style={{ fontFamily: DISPLAY_FONT }}>
                      {service.title}
                    </h3>
                    <p className="text-[13px] text-[#5B6472] leading-relaxed">{service.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <FadeIn delay={0.15} className="flex items-center justify-between flex-wrap gap-4 mt-10 pt-8 border-t border-[#0B1420]/10">
          <p className="text-[14px] text-[#5B6472]">Not sure which category fits your case? Call ahead and we'll advise you.</p>
          <button
            onClick={onBook}
            className="flex items-center gap-2 px-6 py-3 bg-transparent hover:bg-[#0B1420] text-[#0B1420] hover:text-[#FAF7F2] font-medium rounded-full border border-[#0B1420]/20 hover:border-[#0B1420] transition-all text-[14px] whitespace-nowrap"
          >
            <Calendar className="w-4 h-4" /> Book a Consultation
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
