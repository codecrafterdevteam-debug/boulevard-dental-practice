import { Calendar, Phone, AlertCircle } from "lucide-react";
import { PHONE, PHONE_TEL, PHONE_SECONDARY, PHONE_SECONDARY_TEL, waLink, DISPLAY_FONT } from "../../lib/constants";
import { FadeIn } from "../shared/Motion";
import { Eyebrow } from "../shared/Eyebrow";
import { FaWhatsapp } from "react-icons/fa";

export function ClosingCTA({ onBook }: { onBook: () => void }) {
  return (
    <section className="py-24 lg:py-28 bg-[#0B1420]" aria-labelledby="closing-cta-heading">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <h2 id="closing-cta-heading" className="sr-only">Book an Appointment or Get Emergency Care</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <FadeIn direction="left" className="bg-white/[0.04] border border-white/10 rounded-[28px] p-10 lg:p-12 flex flex-col justify-between min-h-[280px]">
            <div>
              <Eyebrow tone="dark">
                Ready when you are
              </Eyebrow>
              <h3
                className="text-[28px] sm:text-[32px] text-white leading-[1.15] tracking-tight mb-3"
                style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
              >
                Book a routine visit
              </h3>
              <p className="text-white/50 text-[14.5px] leading-relaxed max-w-xs">
                Consultations, cleanings, and planned treatment — call or WhatsApp to confirm a time.
              </p>
            </div>
            <button
              onClick={onBook}
              className="mt-8 self-start flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-[#F1ECE2] text-[#0B1420] font-medium rounded-full transition-all hover:-translate-y-0.5 text-[14.5px]"
            >
              <Calendar className="w-4 h-4" /> Book an Appointment
            </button>
          </FadeIn>

          <FadeIn direction="right" className="bg-[#A6432B]/[0.12] border border-[#A6432B]/30 rounded-[28px] p-10 lg:p-12 flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E08064] mb-4">
                <AlertCircle className="w-3.5 h-3.5" /> Dental emergency
              </div>
              <h3
                className="text-[28px] sm:text-[32px] text-white leading-[1.15] tracking-tight mb-3"
                style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
              >
                In pain right now?
              </h3>
              <p className="text-white/50 text-[14.5px] leading-relaxed max-w-xs">
                Call us as soon as you can during clinic hours, and we'll advise you on the fastest way to get seen.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#F1ECE2] text-[#0B1420] font-medium rounded-full transition-all hover:-translate-y-0.5 text-[14px]"
              >
                <Phone className="w-4 h-4" /> {PHONE}
              </a>
              <a
                href={`tel:${PHONE_SECONDARY_TEL}`}
                className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/10 text-white font-medium rounded-full border border-white/25 transition-all text-[14px]"
              >
                <Phone className="w-4 h-4" /> {PHONE_SECONDARY}
              </a>
              <a
                href={waLink("I have a dental emergency and need immediate assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/10 text-white font-medium rounded-full border border-white/25 transition-all text-[14px]"
              >
                <FaWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
