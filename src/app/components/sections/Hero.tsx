import { motion, useReducedMotion } from "motion/react";
import { Calendar, Phone, Star, Shield, ChevronDown } from "lucide-react";
import { ArcUnderline } from "../shared/Arc";
import { PHONE, PHONE_TEL, DISPLAY_FONT } from "../../lib/constants";

export function Hero({ onBook }: { onBook: () => void }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="relative bg-[#FAF7F2] pt-[76px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center py-14 lg:py-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B6472] mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E4F49]" />
              Private Dental Care — Main Gulberg, Lahore
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="text-[42px] sm:text-[54px] lg:text-[64px] text-[#0B1420] leading-[1.05] tracking-tight mb-2"
              style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
            >
              The dental visit
              <br />
              you don't{" "}
              <span className="relative inline-block italic font-normal">
                dread.
                <ArcUnderline className="absolute left-0 -bottom-2 w-full" width={180} />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="text-[17px] text-[#5B6472] leading-relaxed mb-9 mt-6 max-w-md"
            >
              Boulevard Dental Practice is a private dental clinic in Main Gulberg, Lahore, with a team of six doctors covering general, restorative, cosmetic, and specialist implant and periodontal care.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button
                onClick={onBook}
                className="flex items-center gap-2 px-7 py-3.5 bg-[#0B1420] hover:bg-[#0E4F49] text-[#FAF7F2] font-medium rounded-full transition-all hover:-translate-y-0.5 text-[15px]"
              >
                <Calendar className="w-4 h-4" /> Book a Visit
              </button>
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-2 px-7 py-3.5 bg-transparent hover:bg-[#0B1420]/5 text-[#0B1420] font-medium rounded-full border border-[#0B1420]/20 transition-all text-[15px]"
              >
                <Phone className="w-4 h-4" /> {PHONE}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#5B6472]"
            >
              <span className="flex items-center gap-1.5 font-medium text-[#0B1420]">
                <Star className="w-3.5 h-3.5 text-[#AE8A4E] fill-current" /> PMC-verified clinic
              </span>
              <span className="w-1 h-1 rounded-full bg-[#5B6472]/40 hidden sm:block" />
              <span>6 specialist doctors</span>
              <span className="w-1 h-1 rounded-full bg-[#5B6472]/40 hidden sm:block" />
              <span>Open Monday – Saturday</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] bg-[#0B1420]">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&h=1125&fit=crop&auto=format"
                alt="Treatment room at Boulevard Dental Practice, Main Gulberg, Lahore"
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.88) contrast(1.03)" }}
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/55 via-transparent to-[#0B1420]/10" />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-[#FAF7F2] rounded-2xl px-5 py-4 shadow-[0_20px_48px_-12px_rgba(11,20,32,0.28)] border border-[#0B1420]/5 max-w-[220px]">
              <div className="text-[11px] font-semibold text-[#5B6472] uppercase tracking-wider mb-1">Our Team</div>
              <div className="text-[15px] font-semibold text-[#0B1420]" style={{ fontFamily: DISPLAY_FONT }}>
                6 Specialist Doctors
              </div>
              <div className="text-[12px] text-[#5B6472] mt-0.5">Main Gulberg, Lahore</div>
            </div>

            <div className="absolute top-5 right-5 bg-[#FAF7F2]/95 backdrop-blur-sm rounded-xl px-3.5 py-2.5 shadow-lg">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#AE8A4E]" strokeWidth={1.75} />
                <span className="text-[11px] font-semibold text-[#0B1420]">PMC Verified</span>
              </div>
              <div className="text-[10px] text-[#5B6472] mt-0.5 font-mono">Dental Clinic</div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#treatments"
        animate={reduceMotion ? {} : { y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex items-center justify-center absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 text-[#0B1420]/25 hover:text-[#0B1420]/50 transition-colors"
        aria-label="Scroll to treatments"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
