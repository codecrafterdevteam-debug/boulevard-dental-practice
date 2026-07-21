import { ExternalLink, Facebook, Star } from "lucide-react";
import { reviewPlatforms } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { DISPLAY_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

const platformIcon: Record<string, typeof Facebook> = {
  Facebook: Facebook,
};

export function PatientStories() {
  return (
    <section className="py-24 lg:py-32 bg-[#F1ECE2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-lg mb-14">
          <Eyebrow>Patient Reviews</Eyebrow>
          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight mb-4"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            Read what patients say, directly.
          </h2>
          <p className="text-[15px] text-[#5B6472] leading-relaxed">
            Rather than curate quotes here, we'd rather you read verified reviews where they were actually left.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-3 gap-5">
          {reviewPlatforms.map((platform, i) => {
            const Icon = platformIcon[platform.name] ?? Star;
            return (
              <FadeIn key={platform.name} delay={i * 0.08}>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-[#FAF7F2] rounded-2xl p-7 h-full shadow-[0_1px_2px_rgba(11,20,32,0.04)] hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <div>
                    <Icon className="w-6 h-6 text-[#0E4F49] mb-5" strokeWidth={1.5} />
                    <div className="font-medium text-[16px] text-[#0B1420] mb-1" style={{ fontFamily: DISPLAY_FONT }}>
                      {platform.name}
                    </div>
                    <div className="text-[13px] text-[#5B6472]">{platform.handle}</div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-6 pt-5 border-t border-[#0B1420]/8 text-[13px] font-medium text-[#0E4F49] group-hover:gap-2.5 transition-all">
                    View reviews <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </a>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
