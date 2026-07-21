import { Counter } from "../shared/Motion";
import { stats } from "../../data/content";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";

export function ProofStrip() {
  return (
    <section className="bg-[#FAF7F2] border-y border-[#0B1420]/8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#0B1420]/8">
          {stats.map(({ numeric, suffix, text, label }) => (
            <div key={label} className="py-8 px-4 sm:px-6 text-center md:text-left">
              <div
                className="text-3xl sm:text-4xl text-[#0B1420] tracking-tight mb-1"
                style={{ fontFamily: MONO_FONT, fontWeight: 500 }}
              >
                {typeof numeric === "number" ? (
                  <Counter end={numeric} suffix={suffix ?? ""} />
                ) : (
                  <span>{text}</span>
                )}
              </div>
              <div className="text-[12.5px] text-[#5B6472] font-medium" style={{ fontFamily: DISPLAY_FONT }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
