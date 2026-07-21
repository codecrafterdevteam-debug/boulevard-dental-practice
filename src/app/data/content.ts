import {
  Activity, Zap, Heart, Sparkles, Smile, Star, Award, Settings, Shield,
  CheckCircle, Users, Wrench, AlertCircle, ScanLine,
  Syringe, ClipboardCheck, HeartHandshake, Microscope, Stethoscope,
  Banknote, CreditCard, Landmark, CalendarClock,
} from "lucide-react";

export const navLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "The Standard", href: "#standard" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Results", href: "#results" },
  { label: "Your Visit", href: "#visit" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const stats = [
  { numeric: 6, suffix: "", label: "Specialist Doctors" },
  { numeric: 15, suffix: "+", label: "Treatments Offered" },
  { text: "Mon–Sat", label: "Open 6 Days a Week" },
  { text: "PMC", label: "Verified Clinic" },
];

export type ServiceCategory = {
  id: string;
  label: string;
  tagline: string;
  services: { icon: any; title: string; desc: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "general",
    label: "General & Preventive",
    tagline: "The everyday care that keeps a bigger problem from ever starting.",
    services: [
      { icon: Activity, title: "Routine Dental Checkups", desc: "A full examination on a regular schedule, so small issues get caught while they're still small." },
      { icon: Shield, title: "Preventive Dental Care", desc: "Guidance and treatment aimed at stopping decay and gum disease before they take hold." },
      { icon: Sparkles, title: "Scaling & Polishing", desc: "Professional removal of plaque and tartar that a toothbrush alone can't reach." },
      { icon: Users, title: "Pediatric Dentistry", desc: "Dental care for children, delivered at a pace that builds comfort rather than fear." },
    ],
  },
  {
    id: "restorative",
    label: "Restorative",
    tagline: "Repairing what's damaged and restoring how your bite actually functions.",
    services: [
      { icon: Zap, title: "Dental Implants", desc: "A fixed, long-term replacement for missing teeth, planned around your individual bite." },
      { icon: Heart, title: "Root Canal Treatment", desc: "Treatment to save a tooth with infected or damaged pulp, rather than removing it." },
      { icon: CheckCircle, title: "Crowns & Bridges", desc: "Custom-made restorations that rebuild or replace teeth to match your natural bite and shade." },
      { icon: Wrench, title: "Composite Fillings", desc: "Tooth-colored fillings that repair decay without the dark patches of older materials." },
    ],
  },
  {
    id: "cosmetic",
    label: "Cosmetic",
    tagline: "Changes to how your smile looks, planned with your whole face in mind.",
    services: [
      { icon: Sparkles, title: "Cosmetic Dentistry", desc: "A broad range of treatments focused on the appearance of your teeth and smile." },
      { icon: Star, title: "Smile Makeovers", desc: "A combined treatment plan — spanning several procedures — built around one goal: your smile." },
      { icon: Award, title: "Dental Veneers", desc: "Thin custom shells bonded to the front of teeth to correct shape, color, or spacing." },
      { icon: Smile, title: "Teeth Whitening", desc: "Professional whitening to lift years of staining beyond what over-the-counter kits can manage." },
    ],
  },
  {
    id: "specialist",
    label: "Specialist Care",
    tagline: "Advanced treatment led by our implantology, periodontal, and orthodontic specialists.",
    services: [
      { icon: Settings, title: "Orthodontic Braces", desc: "Guided tooth movement to correct alignment and bite over a structured treatment course." },
      { icon: HeartHandshake, title: "Periodontal Treatment", desc: "Treatment for gum disease, aimed at protecting the bone and tissue supporting your teeth." },
      { icon: Microscope, title: "Laser Dentistry", desc: "Laser-assisted procedures used where they offer more precision or a gentler recovery." },
      { icon: ClipboardCheck, title: "Specialist Consultation", desc: "Comprehensive assessment and coordinated treatment planning for patients requiring multidisciplinary dental care.", },
    ],
  },
  {
    id: "emergency",
    label: "Emergency",
    tagline: "For the pain that doesn't wait for a scheduled appointment.",
    services: [
      { icon: AlertCircle, title: "Emergency Dental Care", desc: "Get in touch as soon as a dental emergency happens — call ahead and we'll advise you on next steps." },
      { icon: Stethoscope, title: "Pain Assessment", desc: "A prompt examination to identify the cause of acute pain and the fastest safe way to treat it." },
      { icon: ScanLine, title: "Trauma & Injury Care", desc: "Assessment and treatment for chipped, cracked, or knocked-out teeth." },
      { icon: Syringe, title: "Urgent Referral", desc: "Where a case needs a specific specialist, we'll point you to the right doctor within the practice." },
    ],
  },
];

export const standardPillars = [
  {
    icon: Zap,
    title: "Modern Dental Technology",
    desc: "Boulevard Dental Practice is equipped with modern dental technology, including laser dentistry for procedures where it offers a gentler alternative to conventional methods.",
  },
  {
    icon: Shield,
    title: "PMC-Verified Clinic",
    desc: "The practice operates as a PMC-verified dental clinic, with staff credentialed through Pakistan's regulatory bodies for dental care.",
  },
  {
    icon: Users,
    title: "A Team of Specialists",
    desc: "Six doctors across general dentistry, implantology, periodontics, and prosthodontics — meaning most cases can be treated, and reviewed, within one practice.",
  },
  {
    icon: ClipboardCheck,
    title: "Straightforward Planning",
    desc: "Every treatment is explained and agreed before it begins, so you know what's being done and why.",
  },
];

export const clinicGallery = [
  { src: "1629909613654-28e377c37b09", alt: "Treatment room at Boulevard Dental Practice" },
  { src: "1704455306251-b4634215d98f", alt: "Reception area, Main Gulberg clinic" },
  { src: "1643660526741-094639fbe53a", alt: "Dental chair and diagnostic equipment" },
  { src: "1643660527098-559f89e45a92", alt: "Digital monitor used for treatment planning" },
  { src: "1685022036245-380a447e03bf", alt: "Sterilization area at Boulevard Dental Practice" },
];

export type Doctor = {
  name: string;
  roles: string[];
  qualifications: string;
  initials: string; // Keep as fallback if image is missing
  image: string;
  focus: string;
};

export const doctors: Doctor[] = [
  {
    name: "Dr. Khurram Ataullah",
    image: "/images/doctors/khurram-ataullah.webp",
    roles: ["Dentist", "Implantologist", "Periodontist"],
    qualifications: "BDS, FDSRCS, MDS",
    initials: "KA",
    focus:
      "Focused on dental implants and the treatment of gum and periodontal conditions.",
  },

  {
    name: "Dr. Nasir Saleem",
    image: "/images/doctors/nasir-saleem.webp",
    roles: ["Dentist"],
    qualifications: "BDS, FCPS",
    initials: "NS",
    focus:
      "Provides general and restorative dental care across a wide range of treatments.",
  },

  {
    name: "Dr. Rashid Mahmood",
    image: "/images/doctors/rashid-mahmood.webp",
    roles: ["Dentist"],
    qualifications: "BDS",
    initials: "RM",
    focus:
      "Provides general dental care, from routine checkups to everyday restorative treatment.",
  },

  {
    name: "Dr. Hira Bokhari",
    image: "/images/doctors/hira-bokhari.webp",
    roles: ["Dentist"],
    qualifications: "BDS",
    initials: "HB",
    focus:
      "Focused on general dentistry and preventive dental care.",
  },

  {
    name: "Dr. Mah-e-Noor",
    image: "/images/doctors/mah-e-noor.webp",
    roles: ["Dentist"],
    qualifications: "BDS",
    initials: "MN",
    focus:
      "Provides general dental care for patients of all ages.",
  },

  {
    name: "Dr. Bilal Ahmed Sheikh",
    image: "/images/doctors/bilal-ahmed.webp",
    roles: ["Implantologist", "Prosthodontist"],
    qualifications: "BDS, FRSH (UK), FADI (USA), FICOI (USA)",
    initials: "BS",
    focus:
      "Specializes in dental implants and prosthodontic restoration.",
  },
];

export const doctorsTrustStrip = [
  { icon: Award, label: "Experienced Specialists" },
  { icon: ClipboardCheck, label: "Personalized Treatment Plans" },
  { icon: Microscope, label: "Modern Equipment" },
  { icon: HeartHandshake, label: "Patient-First Care" },
];

export const resultCategories = ["Veneers", "Whitening", "Implants", "Orthodontics"] as const;

export const results = [
  {
  category: "Veneers",
  before: "/results/veneers-before.webp",
  after: "/results/veneers-after.webp",
  title: "Dental Veneers",
  detail: "Illustrative example",
},
{
  category: "Whitening",
  before: "/results/whitening-before.webp",
  after: "/results/whitening-after.webp",
  title: "Teeth Whitening",
  detail: "Illustrative example",
},
{
  category: "Implants",
  before: "/results/implants-before.webp",
  after: "/results/implants-after.webp",
  title: "Dental Implants",
  detail: "Illustrative example",
},
{
  category: "Orthodontics",
  before: "/results/braces-before.webp",
  after: "/results/braces-after.webp",
  title: "Orthodontic Braces",
  detail: "Illustrative example",
}
];

export const reviewPlatforms = [
  { name: "Facebook", handle: "@boulevardental", url: "https://www.facebook.com/boulevardental/" },
  { name: "Marham", handle: "Boulevard Dental Practice", url: "https://www.marham.pk/hospitals/lahore/boulevard-dental-practice/gulberg" },
  { name: "oladoc", handle: "Boulevard Dental Practice", url: "https://oladoc.com/pakistan/lahore/h/boul-dent-prac-lhr/2336" },
];

export const journey = [
  { n: "01", title: "Reach Out", desc: "Call or WhatsApp either clinic number to ask about availability and the right specialist for your case.", icon: Smile },
  { n: "02", title: "Consultation", desc: "An examination with one of our doctors to understand the problem before any treatment is planned.", icon: Users },
  { n: "03", title: "Diagnosis", desc: "Imaging and assessment as needed, reviewed with you so you understand what's actually going on.", icon: ScanLine },
  { n: "04", title: "Treatment Plan", desc: "A clear plan for what's being proposed, agreed with you before any procedure is scheduled.", icon: ClipboardCheck },
  { n: "05", title: "Treatment", desc: "Care delivered by the specialist appropriate to your case.", icon: Heart },
  { n: "06", title: "Follow-Up", desc: "Aftercare guidance so the result holds, not just on the day, but afterward.", icon: CheckCircle },
];

export const pricingTiers = [
  { category: "General & Preventive Care", range: "Confirmed at consultation", note: "Checkups, cleaning, fillings" },
  { category: "Restorative Treatment", range: "Confirmed at consultation", note: "Implants, root canal, crowns & bridges" },
  { category: "Cosmetic Treatment", range: "Confirmed at consultation", note: "Veneers, whitening, smile makeovers" },
  { category: "Orthodontics & Specialist Care", range: "Confirmed at consultation", note: "Braces, periodontal treatment" },
];

export const paymentMethods = [
  { icon: Banknote, method: "Cash", note: "Accepted in clinic" },
  { icon: CreditCard, method: "Card Payment", note: "Ask reception on arrival" },
  { icon: Landmark, method: "Bank Transfer", note: "Available on request" },
  { icon: CalendarClock, method: "Installment Plans", note: "Ask our team about options" },
];

export const insuranceNote = "Insurance coverage varies by provider and plan. Please check with our front desk before your visit to confirm whether your policy is accepted.";

export const faqs = [
  { q: "How do I book an appointment?", a: "Call or WhatsApp either clinic number — +92 321 8429294 or +92 300 8406164 — and our team will confirm a time with the right doctor for your case." },
  { q: "How much will my treatment cost?", a: "It depends on the doctor, the treatment, and the complexity of your case. We don't publish fixed prices online for this reason — costs are confirmed directly with you during your visit, before any treatment is agreed." },
  { q: "What are your opening hours?", a: "Monday to Friday, 2:30 PM – 7:30 PM. Saturday, 3:00 PM – 7:30 PM. We're closed on Sundays." },
  { q: "Which doctor should I see?", a: "It depends on your case — Dr. Khurram Ataullah and Dr. Bilal Ahmed Seikh focus on implants and periodontal/prosthodontic care, while our other doctors cover general and restorative dentistry. Call ahead and we'll point you to the right specialist." },
  { q: "Is professional cleaning painful?", a: "It shouldn't be. Mild sensitivity for a day or two afterward is normal, but the procedure itself is not painful." },
  { q: "What happens in a dental emergency?", a: "Call either clinic number as soon as the issue happens. For a knocked-out tooth, keep it moist — in milk or saliva — and get to the clinic as quickly as possible." },
  { q: "At what age should my child first see a dentist?", a: "Early visits, well before any problems appear, make a real difference in how comfortable a child is with dental care later on. Our pediatric dentistry service is built around exactly that." },
  { q: "Do you accept health insurance?", a: "Coverage depends on your provider and plan. Please check with our front desk before your visit to confirm whether your policy is accepted." },
  { q: "Where exactly are you located?", a: "46 Main Gulberg Road, Main Gulberg, Lahore — see the map and directions below." },
];
