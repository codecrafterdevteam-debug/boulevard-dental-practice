import { standardPillars, clinicGallery } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { ArcMark } from "../shared/Arc";
import { Eyebrow } from "../shared/Eyebrow";
import { DISPLAY_FONT } from "../../lib/constants";

export function BoulevardStandard() {
  return (
    <section id="standard" className="py-24 lg:py-32 bg-[#0B1420]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-20 mb-16">
          <FadeIn direction="left">
            <Eyebrow tone="dark">
              The Boulevard Standard
            </Eyebrow>
            <h2
              className="text-[32px] sm:text-[40px] text-white leading-[1.12] tracking-tight"
              style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
            >
              What "modern clinic" should actually mean.
            </h2>
            <p className="text-[15px] text-white/50 leading-relaxed mt-5 max-w-sm">
              Every clinic claims modern equipment and strict hygiene. Here's specifically what that means inside this one.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {standardPillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <FadeIn key={p.title} delay={i * 0.08} className="bg-[#0B1420]">
                  <div className="p-7 lg:p-8 h-full">
                    <Icon className="w-5 h-5 text-[#AE8A4E] mb-5" strokeWidth={1.5} />
                    <h3 className="font-medium text-[16px] text-white mb-2.5" style={{ fontFamily: DISPLAY_FONT }}>
                      {p.title}
                    </h3>
                    <p className="text-[13.5px] text-white/55 leading-relaxed">{p.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        <FadeIn delay={0.2}>
          <div className="flex items-center gap-3 mb-5">
            <ArcMark color="#AE8A4E" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/55">Inside the clinic</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {clinicGallery.map((img, i) => (
              <div
                key={img.src}
                className={`rounded-xl overflow-hidden bg-white/5 ${i === 0 ? "col-span-2 sm:col-span-2 row-span-2" : ""}`}
                style={{ aspectRatio: i === 0 ? "1/1" : "3/4" }}
              >
                <img
                  src={`https://images.unsplash.com/photo-${img.src}?w=${i === 0 ? 700 : 380}&h=${i === 0 ? 700 : 500}&fit=crop&auto=format`}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  style={{ filter: "saturate(0.85) contrast(1.05)" }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
