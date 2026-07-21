import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { results } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";
import { Eyebrow } from "../shared/Eyebrow";

export function RealResults() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const active = results[activeIdx];

  const handleSlider = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section id="results" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-lg">
            <Eyebrow>
              Real Results
            </Eyebrow>
            <h2
              className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight"
              style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
            >
              Drag the line. See the difference.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {results.map((r, i) => (
              <button
                key={r.category}
                onClick={() => {
                  setActiveIdx(i);
                  setSliderPct(50);
                }}
                className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                  activeIdx === i
                    ? "bg-[#0B1420] text-[#FAF7F2] border-[#0B1420]"
                    : "bg-transparent text-[#5B6472] border-[#0B1420]/15 hover:border-[#0B1420]/40"
                }`}
              >
                {r.category}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="max-w-3xl mx-auto">
          <div
            ref={sliderRef}
            className="relative rounded-[24px] overflow-hidden cursor-col-resize select-none bg-[#0B1420]"
            style={{ aspectRatio: "16/9" }}
            onMouseMove={(e) => handleSlider(e.clientX)}
            onTouchMove={(e) => handleSlider(e.touches[0].clientX)}
          >
            <img
              src={active.after}
              alt={active.title}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: "saturate(0.9)" }}
              loading="lazy"
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
              <img
                src={active.before}
                alt={active.title}
                className="w-full h-full object-cover grayscale"
                style={{ filter: "brightness(0.75)" }}
                loading="lazy"
              />
            </div>
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#FAF7F2] shadow-xl pointer-events-none"
              style={{ left: `${sliderPct}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#FAF7F2] rounded-full shadow-xl flex items-center justify-center">
                <div className="flex gap-0.5">
                  <ChevronLeft className="w-3 h-3 text-[#0B1420]" />
                  <ChevronRight className="w-3 h-3 text-[#0B1420]" />
                </div>
              </div>
            </div>
            <div
              className="absolute top-4 left-4 bg-[#0B1420]/70 backdrop-blur-sm text-white text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ fontFamily: MONO_FONT }}
            >
              Before
            </div>
            <div
              className="absolute top-4 right-4 bg-[#0E4F49] text-white text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ fontFamily: MONO_FONT }}
            >
              After
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="text-[#0B1420] font-medium text-[16px]" style={{ fontFamily: DISPLAY_FONT }}>
                {active.title}
              </div>
              <div className="text-[#5B6472] text-[13px] mt-0.5">{active.detail}</div>
            </div>
            <span className="text-[11px] text-[#5B6472]/70 italic" style={{ fontFamily: DISPLAY_FONT }}>
              Illustrative case — ask us for verified patient records at your consultation
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
