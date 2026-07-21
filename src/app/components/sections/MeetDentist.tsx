import { Calendar } from "lucide-react";
import { doctors, doctorsTrustStrip } from "../../data/content";
import { FadeIn } from "../shared/Motion";
import { Eyebrow } from "../shared/Eyebrow";
import { DISPLAY_FONT, MONO_FONT } from "../../lib/constants";

export function MeetDentist({ onBook }: { onBook: () => void }) {
  return (
    <section id="doctors" className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FadeIn className="max-w-2xl mb-10">
          <Eyebrow>Our Doctors</Eyebrow>

          <h2
            className="text-[32px] sm:text-[40px] text-[#0B1420] leading-[1.12] tracking-tight mb-4"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 500,
            }}
          >
            Meet the specialists behind your smile.
          </h2>

          <p className="text-[15px] text-[#5B6472] leading-relaxed max-w-xl">
            From routine checkups and preventive care to implants and advanced
            restorative dentistry, our team works together to deliver
            personalized treatment — all under one roof at Main Gulberg.
          </p>
        </FadeIn>

        <FadeIn
          delay={0.08}
          className="flex flex-wrap gap-x-8 gap-y-3 mb-14 pb-8 border-b border-[#0B1420]/10"
        >
          {doctorsTrustStrip.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon
                className="w-4 h-4 text-[#0E4F49]"
                strokeWidth={1.5}
              />
              <span className="text-[13px] font-medium text-[#0B1420]">
                {label}
              </span>
            </div>
          ))}
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doc, i) => (
            <FadeIn
              key={doc.name}
              delay={i * 0.06}
              className="h-full"
            >
              <div className="group h-full overflow-hidden rounded-2xl border border-[#0B1420]/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-16px_rgba(11,20,32,0.16)]">

                {/* Doctor Image */}

                <div className="relative aspect-[4/5] overflow-hidden bg-[#F6F3EE]">

                  <img
                    src={doc.image}
                    alt={doc.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = "/images/doctors/placeholder.webp";
                    }}
                  />

                  {/* subtle gradient */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/8 via-transparent to-transparent" />
                </div>

                {/* Content */}

                <div className="flex flex-1 flex-col p-6">

                  <h3
                    className="mb-2 text-[17px] font-medium text-[#0B1420]"
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {doc.name}
                  </h3>

                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {doc.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full bg-[#0E4F49]/8 px-2.5 py-1 text-[10.5px] font-medium text-[#0E4F49]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>

                  <p className="mb-4 text-[13px] leading-relaxed text-[#5B6472]">
                    {doc.focus}
                  </p>

                  <p
                    className="mb-5 text-[10.5px] tracking-wide text-[#5B6472]"
                    style={{ fontFamily: MONO_FONT }}
                  >
                    {doc.qualifications}
                  </p>

                  <button
                    onClick={onBook}
                    className="mt-auto flex items-center justify-center gap-2 rounded-full border border-[#0B1420]/15 py-2.5 text-[13px] font-medium text-[#0B1420] transition-all duration-300 hover:border-[#0B1420] hover:bg-[#0B1420] hover:text-[#FAF7F2]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book Appointment
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}