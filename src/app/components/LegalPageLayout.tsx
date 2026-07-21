import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Nav } from "./sections/Nav";
import { Footer } from "./sections/Footer";
import { RouterLink } from "../lib/router";
import { DISPLAY_FONT } from "../lib/constants";

export function LegalPageLayout({
  title,
  updated,
  onBook,
  children,
}: {
  title: string;
  updated: string;
  onBook: () => void;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0B1420]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Nav onBook={onBook} />

      <div className="pt-[76px]">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 pt-14 pb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-[#5B6472] mb-8">
            <RouterLink to="/" className="hover:text-[#0B1420] transition-colors">
              Home
            </RouterLink>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0B1420] font-medium">{title}</span>
          </nav>

          <h1
            className="text-[36px] sm:text-[46px] text-[#0B1420] leading-[1.1] tracking-tight mb-3"
            style={{ fontFamily: DISPLAY_FONT, fontWeight: 500 }}
          >
            {title}
          </h1>
          <p className="text-[13px] text-[#5B6472]">Last updated: {updated}</p>
        </div>

        <div className="max-w-[820px] mx-auto px-5 sm:px-8 pb-24 lg:pb-32">
          <div className="legal-prose mt-8 pt-10 border-t border-[#0B1420]/10">{children}</div>
        </div>
      </div>

      <Footer />
    </div>
  );
}