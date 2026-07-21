import { LegalPageLayout } from "../LegalPageLayout";
import { PHONE, ADDRESS_LINE } from "../../lib/constants";

export function TermsOfService({ onBook }: { onBook: () => void }) {
  return (
    <LegalPageLayout title="Terms of Service" updated="July 2026" onBook={onBook}>
      <p>
        These Terms of Service explain how you may use the Boulevard Dental Practice
        website and how appointment requests made through it are handled. By
        accessing this website, requesting an appointment, or contacting our
        clinic through the available communication channels, you agree to the
        terms outlined below.
      </p>

      <h2>Purpose of This Website</h2>
      <p>
        This website is designed to provide information about Boulevard Dental
        Practice, our team, treatments, facilities, and appointment options. The
        information presented is intended to help patients make informed decisions
        and contact our clinic conveniently. While we strive to keep all content
        accurate and up to date, some information may change over time without
        prior notice.
      </p>

      <h2>Acceptable Use</h2>
      <p>
        You agree to use this website responsibly and only for lawful purposes.
        You must not attempt to interfere with the website's operation, gain
        unauthorized access to any part of the website or its systems, submit
        misleading information, or misuse any contact forms, booking features, or
        communication channels provided by the clinic.
      </p>

      <h2>Appointment Requests</h2>
      <p>
        Appointment requests submitted through our website, WhatsApp, phone, or
        other communication channels are considered requests only and do not
        constitute a confirmed appointment until our clinic team contacts you with
        a confirmed date and time. We make every effort to respond promptly during
        normal clinic hours.
      </p>

      <h2>Cancellations &amp; Rescheduling</h2>
      <p>
        If you need to cancel or reschedule an appointment, we kindly ask that you
        notify us as early as possible. Advance notice allows us to accommodate
        other patients who may require care. Repeated missed appointments or
        cancellations without reasonable notice may affect future appointment
        scheduling.
      </p>

      <h2>Treatment Information &amp; Pricing</h2>
      <p>
        Every patient has unique dental needs. Treatment recommendations and
        associated costs are determined only after an appropriate clinical
        examination and consultation with one of our dentists. Any pricing or
        treatment information displayed on this website is intended for general
        guidance and should not be interpreted as a guaranteed quotation or final
        treatment plan.
      </p>

      <h2>Medical Disclaimer</h2>
      <p>
        The educational content provided on this website—including treatment
        descriptions, oral health information, FAQs, and other resources—is for
        general informational purposes only. It should not be considered medical
        or dental advice and is not a substitute for a professional examination,
        diagnosis, or treatment by a qualified dentist. If you have concerns about
        your oral health, we encourage you to schedule an in-person consultation
        with our clinical team.
      </p>

      <h2>Before &amp; After Images</h2>
      <p>
        Before-and-after images presented on this website are intended to
        illustrate the types of results that may be achieved through specific
        dental treatments. Individual outcomes vary depending on each patient's
        oral health, treatment requirements, and clinical circumstances. These
        images should not be interpreted as a guarantee of identical results.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        Unless otherwise stated, all website content—including text, graphics,
        logos, branding, photographs, illustrations, icons, and design
        elements—is the property of Boulevard Dental Practice or used with
        appropriate permission. No material from this website may be copied,
        reproduced, distributed, or reused without prior written consent.
      </p>

      <h2>Third-Party Services &amp; External Links</h2>
      <p>
        Our website may provide links to external services such as WhatsApp,
        Google Maps, Facebook, Instagram, or other third-party platforms for your
        convenience. These services operate independently and are governed by
        their own terms and privacy policies. Boulevard Dental Practice is not
        responsible for the content, availability, or practices of external
        websites or services.
      </p>

      <h2>Website Availability</h2>
      <p>
        We aim to keep this website available and functioning smoothly at all
        times. However, maintenance, software updates, technical issues, or
        circumstances beyond our control may occasionally result in temporary
        interruptions or limited functionality. We appreciate your understanding
        should this occur.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        We make every reasonable effort to ensure that the information published
        on this website is accurate, current, and reliable. However, we cannot
        guarantee that all content will always be free from errors or omissions.
        To the fullest extent permitted by applicable law, Boulevard Dental
        Practice shall not be liable for any indirect, incidental, or
        consequential loss arising from the use of this website. Nothing in these
        terms limits or excludes liability that cannot legally be excluded,
        including responsibilities relating to the professional dental care
        provided at our clinic.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these Terms of Service periodically to reflect changes in
        our clinic, legal requirements, or website functionality. Any updates will
        become effective immediately upon publication, and the revision date shown
        at the top of this page will always indicate the latest version.
      </p>

      <h2>Governing Law</h2>
      <p>
        These Terms of Service are governed by the laws of the Islamic Republic of
        Pakistan. Any dispute arising from the use of this website or these terms
        shall be subject to the exclusive jurisdiction of the competent courts in
        Lahore, Punjab.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions regarding these Terms of Service or require
        further clarification, please contact Boulevard Dental Practice. Our team
        will be happy to assist you.
      </p>

      <p>
        <strong>Address:</strong> {ADDRESS_LINE}
        <br />
        <strong>Phone:</strong> {PHONE}
      </p>
    </LegalPageLayout>
  );
}
