import { LegalPageLayout } from "../LegalPageLayout";
import { PHONE, ADDRESS_LINE } from "../../lib/constants";

export function PrivacyPolicy({ onBook }: { onBook: () => void }) {
  return (
    <LegalPageLayout title="Privacy Policy" updated="July 2026" onBook={onBook}>
      <p>
        Boulevard Dental Practice ("we", "us", or "our") is committed to
        protecting your privacy and handling your personal information with care,
        transparency, and respect. This Privacy Policy explains what information
        we collect when you visit our website, request an appointment, or contact
        our clinic, how that information is used, and the choices available to
        you regarding your personal data.
      </p>

      <h2>Information We Collect</h2>
      <p>
        Depending on how you interact with our website or clinic, we may collect
        the following information:
      </p>

      <ul>
        <li>
          <strong>Contact Information</strong>, such as your name, phone number,
          and any other details you voluntarily provide when requesting an
          appointment or contacting us.
        </li>

        <li>
          <strong>Appointment Details</strong>, including your preferred date,
          requested treatment, and any notes you choose to share with our team.
        </li>

        <li>
          <strong>Communication Records</strong>, including conversations through
          phone calls, WhatsApp, or other communication channels used to assist
          with scheduling and patient support.
        </li>

        <li>
          <strong>Technical Information</strong>, such as browser type, device
          information, operating system, and general website usage statistics
          collected automatically during your visit.
        </li>
      </ul>

      <p>
        We do not collect detailed medical histories or clinical treatment
        records through this website. Clinical information relevant to your care
        is collected directly by our dental professionals during consultations
        and maintained securely as part of your patient record.
      </p>

      <h2>How We Use Your Information</h2>

      <p>Your information may be used to:</p>

      <ul>
        <li>Respond to appointment requests and enquiries.</li>

        <li>Schedule, confirm, or reschedule appointments.</li>

        <li>
          Contact you regarding your upcoming visit through phone or WhatsApp.
        </li>

        <li>
          Maintain accurate administrative records necessary for patient care.
        </li>

        <li>
          Improve our website, services, and overall patient experience.
        </li>

        <li>
          Comply with applicable legal, regulatory, or professional obligations.
        </li>
      </ul>

      <p>
        We do <strong>not</strong> sell, rent, or share your personal
        information with third parties for advertising or marketing purposes.
      </p>

      <h2>WhatsApp &amp; Third-Party Services</h2>

      <p>
        If you choose to communicate with us through WhatsApp, your messages and
        phone number are processed through WhatsApp, a service provided by Meta
        Platforms, Inc. While we treat conversations with appropriate
        confidentiality, the handling of information within WhatsApp is also
        governed by WhatsApp's own Privacy Policy and Terms of Service.
      </p>

      <p>
        Our website may also include links to third-party platforms such as
        Google Maps, Facebook, or Instagram. These services operate independently
        and have their own privacy practices, for which Boulevard Dental Practice
        is not responsible.
      </p>

      <h2>Cookies &amp; Website Analytics</h2>

      <p>
        Our website may use essential cookies and basic analytics technologies to
        improve functionality, understand visitor behaviour, and enhance user
        experience. These technologies generally collect anonymous usage
        information and are not used to create advertising profiles or identify
        you personally.
      </p>

      <h2>Data Security</h2>

      <p>
        We take reasonable administrative and technical measures to protect the
        personal information entrusted to us against unauthorized access,
        disclosure, alteration, or misuse. While no online system can guarantee
        absolute security, we continuously strive to maintain appropriate
        safeguards for patient information.
      </p>

      <h2>Data Retention</h2>

      <p>
        Appointment enquiries and contact information are retained only for as
        long as reasonably necessary to provide our services, manage patient
        relationships, and comply with applicable legal or professional
        record-keeping requirements in Pakistan.
      </p>

      <p>
        Information that forms part of your official clinical record may be
        retained for the period required by applicable healthcare regulations and
        professional standards.
      </p>

      <h2>Your Rights</h2>

      <p>You may contact us at any time to:</p>

      <ul>
        <li>Request access to the personal information we hold about you.</li>

        <li>Correct inaccurate or outdated contact information.</li>

        <li>
          Request deletion of personal information that is not legally or
          professionally required to be retained.
        </li>

        <li>Ask questions about how your information is handled.</li>
      </ul>

      <p>
        We will make reasonable efforts to respond to all legitimate privacy
        requests in a timely manner.
      </p>

      <h2>Changes to This Privacy Policy</h2>

      <p>
        We may update this Privacy Policy periodically to reflect changes in our
        services, legal requirements, or privacy practices. The "Last Updated"
        date shown at the top of this page indicates the most recent revision,
        and any updates become effective immediately upon publication.
      </p>

      <h2>Contact Us</h2>

      <p>
        If you have any questions regarding this Privacy Policy or how your
        personal information is handled, please contact our clinic using the
        details below.
      </p>

      <p>
        <strong>Address:</strong> {ADDRESS_LINE}
        <br />
        <strong>Phone:</strong> {PHONE}
      </p>
    </LegalPageLayout>
  );
}