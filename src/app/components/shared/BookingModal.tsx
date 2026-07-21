import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { serviceCategories } from "../../data/content";
import { waLink, DISPLAY_FONT } from "../../lib/constants";

type FormState = {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
};

const allTreatments = serviceCategories.flatMap((c) => c.services.map((s) => s.title));

const empty: FormState = { name: "", phone: "", treatment: "", date: "", message: "" };

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<Element | null>(null);

  const set = (field: keyof FormState, value: string) => setForm((f) => ({ ...f, [field]: value }));

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      (triggerRef.current as HTMLElement | null)?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const validateStep1 = () => {
    const e: typeof errors = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^[\d+\s-]{7,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: typeof errors = {};
    if (!form.treatment) e.treatment = "Select a treatment.";
    if (!form.date) e.date = "Choose a preferred date.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const reset = () => {
    setStep(1);
    setForm(empty);
    setErrors({});
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const waMessage = `Hi, I'd like to book an appointment at Boulevard Dental Practice.\nName: ${form.name}\nPhone: ${form.phone}\nTreatment: ${form.treatment}\nPreferred date: ${form.date}${form.message ? `\nNote: ${form.message}` : ""}`;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0B1420]/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            ref={dialogRef}
            className="relative bg-[#FAF7F2] rounded-[28px] w-full max-w-md shadow-2xl max-h-[92vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                {step > 1 && step < 3 ? (
                  <button
                    onClick={() => setStep((s) => (s - 1) as 1 | 2)}
                    className="w-8 h-8 rounded-full bg-[#0B1420]/5 flex items-center justify-center hover:bg-[#0B1420]/10 transition-colors"
                    aria-label="Back"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#0B1420]" />
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`h-1.5 rounded-full transition-all ${
                        s === step ? "w-5 bg-[#0E4F49]" : s < step ? "w-1.5 bg-[#0E4F49]" : "w-1.5 bg-[#0B1420]/15"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-[#0B1420]/5 flex items-center justify-center hover:bg-[#0B1420]/10 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4 text-[#0B1420]" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>
                    <h3 id="booking-modal-title" className="text-[22px] font-medium text-[#0B1420] mb-1" style={{ fontFamily: DISPLAY_FONT }}>
                      Let's start with you
                    </h3>
                    <p className="text-[#5B6472] text-[13.5px] mb-6">Step 1 of 3 — your details</p>
                    <div className="space-y-4">
                      <Field label="Full Name" error={errors.name}>
                        <input
                          ref={firstFieldRef}
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          placeholder="Your full name"
                          className={inputCls(!!errors.name)}
                        />
                      </Field>
                      <Field label="Phone Number" error={errors.phone}>
                        <input
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          placeholder="+92 3XX XXXXXXX"
                          className={inputCls(!!errors.phone)}
                        />
                      </Field>
                    </div>
                    <button
                      onClick={() => validateStep1() && setStep(2)}
                      className="mt-7 w-full py-3.5 bg-[#0B1420] hover:bg-[#0E4F49] text-white font-medium rounded-full transition-colors text-[14.5px]"
                    >
                      Continue
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>
                    <h3 id="booking-modal-title" className="text-[22px] font-medium text-[#0B1420] mb-1" style={{ fontFamily: DISPLAY_FONT }}>
                      What, and when
                    </h3>
                    <p className="text-[#5B6472] text-[13.5px] mb-6">Step 2 of 3 — treatment &amp; date</p>
                    <div className="space-y-4">
                      <Field label="Treatment" error={errors.treatment}>
                        <select
                          value={form.treatment}
                          onChange={(e) => set("treatment", e.target.value)}
                          className={inputCls(!!errors.treatment)}
                        >
                          <option value="">Select a treatment</option>
                          <option value="Not sure — need advice">Not sure — need advice</option>
                          {allTreatments.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Preferred Date" error={errors.date}>
                        <input
                          type="date"
                          value={form.date}
                          onChange={(e) => set("date", e.target.value)}
                          min={new Date().toISOString().split("T")[0]}
                          className={inputCls(!!errors.date)}
                        />
                      </Field>
                      <Field label="Message (optional)">
                        <textarea
                          value={form.message}
                          onChange={(e) => set("message", e.target.value)}
                          rows={2}
                          placeholder="Anything we should know before your visit?"
                          className={`${inputCls(false)} resize-none`}
                        />
                      </Field>
                    </div>
                    <button
                      onClick={() => validateStep2() && setStep(3)}
                      className="mt-7 w-full py-3.5 bg-[#0B1420] hover:bg-[#0E4F49] text-white font-medium rounded-full transition-colors text-[14.5px]"
                    >
                      Review Request
                    </button>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22 }}>
                    <div className="w-11 h-11 rounded-full bg-[#0E4F49]/10 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-5 h-5 text-[#0E4F49]" />
                    </div>
                    <h3 id="booking-modal-title" className="text-[22px] font-medium text-[#0B1420] mb-1" style={{ fontFamily: DISPLAY_FONT }}>
                      Ready to send
                    </h3>
                    <p className="text-[#5B6472] text-[13.5px] mb-6">Step 3 of 3 — confirm &amp; send via WhatsApp</p>

                    <div className="bg-white rounded-2xl p-5 space-y-2.5 mb-6 border border-[#0B1420]/8">
                      <SummaryRow label="Name" value={form.name} />
                      <SummaryRow label="Phone" value={form.phone} />
                      <SummaryRow label="Treatment" value={form.treatment} />
                      <SummaryRow label="Date" value={form.date} />
                    </div>

                    <a
                      href={waLink(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setTimeout(handleClose, 400)}
                      className="w-full py-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-medium rounded-full flex items-center justify-center gap-2 transition-colors text-[14.5px]"
                    >
                      <FaWhatsapp className="w-4 h-4" /> Send via WhatsApp
                    </a>
                    <p className="text-[12px] text-[#5B6472] text-center mt-3.5">
                      Opens WhatsApp with your details pre-filled — our team replies within the hour, during clinic hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-[12.5px] font-medium text-[#0B1420] block mb-1.5">{label}</label>
      {children}
      {error && <p role="alert" className="text-[11.5px] text-[#A6432B] mt-1.5">{error}</p>}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-[13px]">
      <span className="text-[#5B6472]">{label}</span>
      <span className="font-medium text-[#0B1420] text-right truncate max-w-[220px]">{value || "—"}</span>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return `w-full border ${
    hasError ? "border-[#A6432B]/50" : "border-[#0B1420]/12"
  } text-[#0B1420] placeholder-[#5B6472]/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0E4F49] transition-colors bg-white`;
}
