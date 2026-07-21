import { MapPin, Phone, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE, PHONE_TEL, PHONE_SECONDARY, PHONE_SECONDARY_TEL, ADDRESS_LINE, MAPS_EMBED, DISPLAY_FONT, MONO_FONT } from "../../lib/constants";
import { FadeIn } from "../shared/Motion";
import { Eyebrow } from "../shared/Eyebrow";

const hours = [
  { day: "Monday – Friday", time: "2:30 PM – 7:30 PM" },
  { day: "Saturday", time: "3:00 PM – 7:30 PM" },
  { day: "Sunday", time: "Closed" },
];

export function VisitUs() {
  return (
    <section id="visit-us" className="py-24 lg:py-32 bg-[#F1ECE2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-xl mb-14">
          <Eyebrow>Find Us</Eyebrow>
          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Main Gulberg — in the heart of Lahore.
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8">
          <FadeIn delay={0.1}>
            <div className="rounded-[24px] overflow-hidden shadow-sm bg-[#FAF7F2] aspect-[16/10]">
              <iframe
                src={MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Boulevard Dental Practice location, Main Gulberg, Lahore"
                className="w-full h-full"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="space-y-3">
            {[
              { Icon: MapPin, label: "Address", value: ADDRESS_LINE },
              { Icon: Phone, label: "Phone", value: PHONE, href: `tel:${PHONE_TEL}` },
              { Icon: Phone, label: "Phone (Alt.)", value: PHONE_SECONDARY, href: `tel:${PHONE_SECONDARY_TEL}` },
              { Icon: FaWhatsapp, label: "WhatsApp", value: PHONE, href: `https://wa.me/${PHONE_TEL.replace("+", "")}` },
            ].map(({ Icon, label, value, href }) => {
              const content = (
                <div className="flex items-start gap-4 bg-[#FAF7F2] rounded-2xl p-5">
                  <Icon className="w-4 h-4 text-[#0E4F49] flex-shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <div className="text-[10px] font-semibold text-[#5B6472] uppercase tracking-widest mb-1" style={{ fontFamily: MONO_FONT }}>
                      {label}
                    </div>
                    <div className="text-[14px] font-medium text-[#0B1420]">{value}</div>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} className="block hover:opacity-80 transition-opacity">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <div className="bg-[#FAF7F2] rounded-2xl p-5">
              <div className="flex items-center gap-2.5 mb-3.5">
                <Clock className="w-4 h-4 text-[#0E4F49]" strokeWidth={1.5} />
                <span className="text-[10px] font-semibold text-[#5B6472] uppercase tracking-widest" style={{ fontFamily: MONO_FONT }}>
                  Hours
                </span>
              </div>
              <div className="space-y-2">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between gap-4 text-[13px]">
                    <span className="text-[#5B6472]">{day}</span>
                    <span className="font-medium text-[#0B1420] text-right">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}