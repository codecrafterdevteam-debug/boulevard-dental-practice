import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { navLinks } from "../../data/content";
import { PHONE, PHONE_TEL, DISPLAY_FONT } from "../../lib/constants";
import { ToothMark } from "../shared/Icons";

export function Nav({ onBook }: { onBook: () => void }) {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#FAF7F2]/92 backdrop-blur-md shadow-[0_1px_0_0_rgba(11,20,32,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-[76px]">
          <a href="#home" className="flex items-center gap-2.5 flex-shrink-0 group">
            <span
              className="w-9 h-9 rounded-full border-[1.5px] border-[#0B1420] flex items-center justify-center group-hover:bg-[#0B1420] transition-colors"
            >
              <ToothMark className="w-[18px] h-[18px]" color="#AE8A4E" />
            </span>
            <span className="leading-none">
              <span className="block text-[15px] font-semibold text-[#0B1420] tracking-tight" style={{ fontFamily: DISPLAY_FONT }}>
                Boulevard
              </span>
              <span className="block text-[9.5px] text-[#82673A] font-semibold tracking-[0.22em] uppercase mt-0.5">
                Dental Practice
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="px-3.5 py-2 text-[13px] font-medium text-[#0B1420]/60 hover:text-[#0B1420] transition-colors whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center gap-1.5 text-[13px] font-medium text-[#0B1420]/70 hover:text-[#0B1420] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              {PHONE}
            </a>
            <button
              onClick={onBook}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#0B1420] hover:bg-[#0E4F49] text-[#FAF7F2] text-[13px] font-medium rounded-full transition-colors whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book a Visit
            </button>
          </div>

          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#0B1420]/15"
            onClick={() => setNavOpen(!navOpen)}
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
          >
            {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {navOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-t border-[#0B1420]/8 px-5 py-4 space-y-0.5">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setNavOpen(false)}
              className="block px-3 py-3 text-[15px] font-medium text-[#0B1420]/80 hover:text-[#0B1420] transition-colors"
            >
              {label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center justify-center gap-2 py-3 border border-[#0B1420]/15 rounded-full text-sm font-medium"
            >
              <Phone className="w-4 h-4" /> {PHONE}
            </a>
            <button
              onClick={() => {
                onBook();
                setNavOpen(false);
              }}
              className="py-3 bg-[#0B1420] text-[#FAF7F2] text-sm font-medium rounded-full"
            >
              Book a Visit
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}