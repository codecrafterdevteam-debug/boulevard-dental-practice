import { Info, Shield } from "lucide-react";
import { pricingTiers, paymentMethods, insuranceNote } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

export function InvestmentCare({ onBook }: { onBook: () => void }) {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-xl mb-14">
          <Eyebrow>
            Investment &amp; Care
          </Eyebrow>
          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight mb-4"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Straightforward costs, confirmed with you directly.
          </h2>
          <p className="text-[15px] text-[#5B6472] leading-relaxed">
            Fees depend on the doctor and the complexity of your case, so we don't publish fixed prices online — every plan is costed and agreed with you at consultation.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-14">
          <FadeIn delay={0.1}>
            <div className="border-t border-[#0B1420]/12">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.category}
                  className="flex items-center justify-between gap-4 py-5 border-b border-[#0B1420]/12"
                >
                  <div>
                    <div className="font-medium text-[14.5px] text-[#0B1420]" style={{ fontFamily: DISPLAY_FONT }}>
                      {tier.category}
                    </div>
                    <div className="text-[12px] text-[#5B6472] mt-0.5">{tier.note}</div>
                  </div>
                  <div
                    className="text-[13.5px] text-[#0E4F49] font-medium whitespace-nowrap"
                    style={{ fontFamily: MONO_FONT }}
                  >
                    {tier.range}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={onBook}
              className="mt-7 inline-block py-2 text-[13.5px] font-medium text-[#0B1420] underline decoration-[#AE8A4E] decoration-2 underline-offset-4 hover:text-[#0E4F49] transition-colors"
            >
              Ask for my quote →
            </button>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-5">
            <div className="bg-[#0B1420] rounded-2xl p-7 text-white">
              <Shield className="w-5 h-5 text-[#AE8A4E] mb-4" strokeWidth={1.5} />
              <h3 className="font-medium text-[16px] mb-3" style={{ fontFamily: DISPLAY_FONT }}>
                Insurance
              </h3>
              <div className="flex items-start gap-2 text-[13px] text-white/70 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#AE8A4E] flex-shrink-0 mt-0.5" />
                {insuranceNote}
              </div>
            </div>

            <div className="bg-[#F1ECE2] rounded-2xl p-7">
              <h3 className="font-medium text-[16px] text-[#0B1420] mb-4" style={{ fontFamily: DISPLAY_FONT }}>
                Payment Options
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.method} className="flex flex-col">
                      <div className="w-8 h-8 rounded-lg bg-[#0E4F49]/10 flex items-center justify-center mb-2">
                        <Icon className="w-4 h-4 text-[#0E4F49]" strokeWidth={1.75} />
                      </div>
                      <div className="text-[12.5px] font-medium text-[#0B1420]">{p.method}</div>
                      <div className="text-[10.5px] text-[#5B6472]">{p.note}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
