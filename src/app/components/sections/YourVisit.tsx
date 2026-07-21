import { journey } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { JourneyPath } from "../shared/Arc";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

export function YourVisit() {
  return (
    <section id="visit" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-xl mb-16">
          <Eyebrow>
            Your Visit
          </Eyebrow>
          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Six steps. No part of it is a mystery.
          </h2>
        </FadeIn>

        <div className="relative">
          <JourneyPath className="top-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12">
            {journey.map((step, i) => {
              const Icon = step.icon;
              return (
                <FadeIn key={step.n} delay={i * 0.08} className="relative text-left lg:text-center">
                  <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border-[1.5px] border-[#0B1420] flex items-center justify-center mx-auto mb-5 relative z-10">
                    <Icon className="w-5 h-5 text-[#0B1420]" strokeWidth={1.5} />
                  </div>
                  <div
                    className="text-[10.5px] font-medium text-[#AE8A4E] tracking-widest mb-1.5"
                    style={{ fontFamily: MONO_FONT }}
                  >
                    {step.n}
                  </div>
                  <h3 className="font-medium text-[14px] text-[#0B1420] mb-1.5" style={{ fontFamily: DISPLAY_FONT }}>
                    {step.title}
                  </h3>
                  <p className="text-[12px] text-[#5B6472] leading-relaxed">{step.desc}</p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
