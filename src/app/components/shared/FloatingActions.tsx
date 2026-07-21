import { Phone, Calendar } from "lucide-react";
import { PHONE, PHONE_TEL, waLink } from "../../lib/constants";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingActions({ onBook }: { onBook: () => void }) {
  return (
    <>
      <a
        href={waLink("Hi! I'd like to book an appointment at Boulevard Dental Practice.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-32 lg:bottom-7 right-5 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-7 h-7 text-white" />
      </a>

      <div
        className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#0B1420]/10 px-4 pt-3 flex gap-2 shadow-xl"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0B1420]/5 rounded-full text-[#0B1420] font-medium text-[13px]"
        >
          <Phone className="w-4 h-4" /> {PHONE}
        </a>
        <button
          onClick={onBook}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0B1420] rounded-full text-white font-medium text-[13px]"
        >
          <Calendar className="w-4 h-4" /> Book
        </button>
      </div>
    </>
  );
}
