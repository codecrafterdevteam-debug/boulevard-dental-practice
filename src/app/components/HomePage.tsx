import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { ProofStrip } from "./sections/ProofStrip";
import { TreatmentDirectory } from "./sections/TreatmentDirectory";
import { BoulevardStandard } from "./sections/BoulevardStandard";
import { MeetDentist } from "./sections/MeetDentist";
import { RealResults } from "./sections/RealResults";
import { PatientStories } from "./sections/PatientStories";
import { YourVisit } from "./sections/YourVisit";
import { InvestmentCare } from "./sections/InvestmentCare";
import { FAQ } from "./sections/FAQ";
import { ClosingCTA } from "./sections/ClosingCTA";
import { VisitUs } from "./sections/VisitUs";
import { Footer } from "./sections/Footer";

export function HomePage({ onBook }: { onBook: () => void }) {
  return (
    <>
      <Nav onBook={onBook} />
      <Hero onBook={onBook} />
      <ProofStrip />
      <TreatmentDirectory onBook={onBook} />
      <BoulevardStandard />
      <MeetDentist onBook={onBook} />
      <RealResults />
      <PatientStories />
      <YourVisit />
      <InvestmentCare onBook={onBook} />
      <FAQ />
      <ClosingCTA onBook={onBook} />
      <VisitUs />
      <Footer />
    </>
  );
}
