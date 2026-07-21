import { useState } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { HomePage } from "./components/HomePage";
import { PrivacyPolicy } from "./components/pages/Privacypolicy";
import { TermsOfService } from "./components/pages/TermsOfService";
import { BookingModal } from "./components/shared/BookingModal";
import { FloatingActions } from "./components/shared/FloatingActions";

function AppShell() {
  const { path } = useRouter();
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => setBookingOpen(true);

  let page: React.ReactNode;
  if (path === "/privacy-policy") {
    page = <PrivacyPolicy onBook={openBooking} />;
  } else if (path === "/terms-of-service") {
    page = <TermsOfService onBook={openBooking} />;
  } else {
    page = <HomePage onBook={openBooking} />;
  }

  return (
    <div
      className="min-h-screen bg-[#FAF7F2] text-[#0B1420] overflow-x-hidden pb-24 lg:pb-0"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {page}
      <FloatingActions onBook={openBooking} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}