import {
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Clock3,
} from "lucide-react";
import { navLinks, serviceCategories } from "../../data/content";
import {
  PHONE,
  PHONE_TEL,
  PHONE_SECONDARY,
  PHONE_SECONDARY_TEL,
  EMAIL,
  EMAIL_MAILTO,
  ADDRESS_LINE,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  DISPLAY_FONT,
} from "../../lib/constants";
import { ArcMark } from "../shared/Arc";
import { ToothMark } from "../shared/Icons";
import { FaWhatsapp } from "react-icons/fa";
import { RouterLink } from "../../lib/router";

export function Footer() {
  return (
    <footer className="bg-[#0B1420] text-white pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-10 gap-y-9 pb-12 border-b border-white/10">
          <div className="md:col-span-1">
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-5">
              <span
                className="w-9 h-9 rounded-full border-[1.5px] border-white/40 flex items-center justify-center"
              >
                <ToothMark className="w-[18px] h-[18px]" color="#AE8A4E" />
              </span>
              <div>
                <span className="text-[15px] font-semibold leading-none block" style={{ fontFamily: DISPLAY_FONT }}>
                  Boulevard
                </span>
                <span className="text-[9.5px] text-[#AE8A4E] font-semibold tracking-[0.22em] uppercase leading-none">
                  Dental Practice
                </span>
              </div>
            </div>
            <p className="mx-auto md:mx-0 max-w-[220px] text-center md:text-left text-white/55 text-[13px] leading-relaxed mb-5">
              Private dental care in Main Gulberg, Lahore — a team of specialist doctors across general, restorative, and cosmetic dentistry.
            </p>
            <div className="flex justify-center md:justify-start gap-2">
              <a
              href={EMAIL_MAILTO}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#EA4335] flex items-center justify-center transition-colors"
              aria-label="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#1877F2] flex items-center justify-center transition-colors"
              aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              
              <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#E4405F] flex items-center justify-center transition-colors"
              aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              
              <a
              href={`https://wa.me/${PHONE_TEL.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#25D366] flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold text-[11px] uppercase tracking-widest text-white/55 mb-5">Explore</h3>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="inline-block py-1.5 text-[13px] text-white/55 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold text-[11px] uppercase tracking-widest text-white/55 mb-5">Treatments</h3>
            <ul className="space-y-2.5">
              {serviceCategories.map((c) => (
                <li key={c.id}>
                  <a href="#treatments" className="inline-block py-1.5 text-[13px] text-white/55 hover:text-white transition-colors">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold text-[11px] uppercase tracking-widest text-white/55 mb-5">Contact</h3>
            <ul className="space-y-3.5">
              <li className="flex justify-center md:justify-start gap-2.5 text-[13px] text-white/55">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#AE8A4E]" />
                <span>{ADDRESS_LINE}</span>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="flex justify-center md:justify-start gap-2.5 py-1 text-[13px] text-white/55 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0 text-[#AE8A4E]" />
                  <span>{PHONE}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_SECONDARY_TEL}`} className="flex justify-center md:justify-start gap-2.5 py-1 text-[13px] text-white/55 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 flex-shrink-0 text-[#AE8A4E]" />
                  <span>{PHONE_SECONDARY}</span>
                </a>
              </li>
              <li>
                <a href={EMAIL_MAILTO} className="flex justify-center md:justify-start gap-2.5 py-1 text-[13px] text-white/55 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 flex-shrink-0 text-[#AE8A4E]" />
                  <span>{EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col items-center text-center gap-5 md:flex-row md:items-center md:justify-between md:text-left md:gap-4 text-[12px] text-white/50">
          <div className="flex items-center gap-3">
            <ArcMark color="rgba(255,255,255,0.25)" />
            <span>© {new Date().getFullYear()} Boulevard Dental Practice, Lahore.</span>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-x-5 gap-y-2">
            <RouterLink to="/privacy-policy" className="inline-block py-1.5 text-white/50 hover:text-white/80 transition-colors">
              Privacy Policy
            </RouterLink>
            <RouterLink to="/terms-of-service" className="inline-block py-1.5 text-white/50 hover:text-white/80 transition-colors">
              Terms of Service
            </RouterLink>
            <span className="hidden md:inline text-white/20">·</span>
            <span className="inline-block py-1.5 text-white/35">
              Made with care by{" "}
              <a
                href="https://github.com/zavaro-oss"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white/80 transition-colors underline decoration-white/20 underline-offset-2"
              >
                Zavaro
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
