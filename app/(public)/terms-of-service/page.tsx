import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LegalSections, LegalP, LegalList, LegalSubheading, type LegalSectionData } from "@/components/legal/LegalContent";
import type { LegalTocItem } from "@/components/legal/LegalToc";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Align Aura website, bookings, and offerings.",
};

const LAST_UPDATED = "August 14, 2026";
const CONTACT_EMAIL = "alignaurareadings@gmail.com";

const SECTIONS: LegalSectionData[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    content: (
      <LegalP>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Align Aura website and the readings,
        consultations, and other offerings we provide (together, the &ldquo;Services&rdquo;). Please read them
        carefully — they set expectations for both of us and help our work together go smoothly.
      </LegalP>
    ),
  },
  {
    id: "acceptance",
    number: "02",
    title: "Acceptance of Terms",
    content: (
      <LegalP>
        By visiting our website, booking a session, or otherwise using our Services, you agree to be bound by these
        Terms. If you don&rsquo;t agree with any part of them, please don&rsquo;t use our Services, or reach out to
        us first so we can address your concerns.
      </LegalP>
    ),
  },
  {
    id: "description-of-services",
    number: "03",
    title: "Description of Services",
    content: (
      <>
        <LegalP>
          Align Aura offers guidance, readings, and educational content rooted in Vedic wisdom, which may include
          astrology consultations, numerology sessions, wellness guidance, and related offerings, delivered in
          person and/or virtually.
        </LegalP>
        <LegalP>
          Our Services are intended for personal reflection, guidance, and educational purposes. They are not a
          substitute for professional medical, legal, financial, or psychological advice, and should not be treated
          as such.
        </LegalP>
      </>
    ),
  },
  {
    id: "appointments-and-bookings",
    number: "04",
    title: "Appointments & Bookings",
    content: (
      <>
        <LegalP>
          Sessions are booked through our website, by email, or by other methods we make available from time to
          time. When you book a session, please provide accurate information so we can prepare appropriately.
        </LegalP>
        <LegalList
          items={[
            "Appointments are confirmed once you receive confirmation from us — a submitted request alone doesn't guarantee a booked slot.",
            "Please arrive or log on promptly for your scheduled time. Late arrivals may result in a shortened session out of respect for the next client.",
            "We reserve the right to reschedule a session in the event of unforeseen circumstances, and we'll make every effort to offer a suitable alternative time.",
          ]}
        />
      </>
    ),
  },
  {
    id: "user-responsibilities",
    number: "05",
    title: "User Responsibilities",
    content: (
      <>
        <LegalP>When using our Services, you agree to:</LegalP>
        <LegalList
          items={[
            "Provide accurate and truthful information, including any details relevant to your reading or consultation.",
            "Use our website and Services lawfully and respectfully.",
            "Not attempt to disrupt, misuse, or gain unauthorized access to our website or systems.",
            "Understand that guidance provided through our Services is intended to support your own reflection and decision-making, not to replace it.",
          ]}
        />
      </>
    ),
  },
  {
    id: "payments-and-fees",
    number: "06",
    title: "Payments & Fees",
    content: (
      <>
        <LegalP>
          Fees for our offerings are listed on our website or shared with you at the time of booking. Payment is due
          as specified when you book a session, unless we&rsquo;ve agreed to different terms in writing.
        </LegalP>
        <LegalP>
          Payments are processed through third-party payment providers. We don&rsquo;t store your full payment card
          details on our own systems.
        </LegalP>
      </>
    ),
  },
  {
    id: "cancellations-and-refunds",
    number: "07",
    title: "Cancellations & Refunds",
    content: (
      <>
        <LegalP>
          We understand plans change. Unless otherwise stated at the time of booking, our general cancellation
          approach is:
        </LegalP>
        <LegalList
          items={[
            "Sessions cancelled or rescheduled with reasonable advance notice are typically not charged a fee.",
            "Late cancellations, missed appointments, or no-shows may not be eligible for a refund or credit.",
            "Refund requests are reviewed on a case-by-case basis — if something doesn't feel right about your session, please reach out and we'll do our best to make it right.",
          ]}
        />
        <LegalP>
          Specific cancellation windows and refund terms for a given offering will be communicated to you at the
          time of booking.
        </LegalP>
      </>
    ),
  },
  {
    id: "intellectual-property",
    number: "08",
    title: "Intellectual Property",
    content: (
      <LegalP>
        All content on our website — including text, graphics, logos, and educational materials — is the property of
        Align Aura or its licensors, and is protected by applicable intellectual property laws. You may view and
        share our content for personal, non-commercial use, but you may not reproduce, distribute, or create
        derivative works from it without our prior written permission.
      </LegalP>
    ),
  },
  {
    id: "third-party-links",
    number: "09",
    title: "Third-Party Links and Services",
    content: (
      <LegalP>
        Our website may link to third-party websites or rely on third-party tools (such as scheduling or payment
        providers) that are not owned or controlled by Align Aura. We aren&rsquo;t responsible for the content,
        accuracy, or practices of any third-party site or service, and linking to them doesn&rsquo;t imply our
        endorsement.
      </LegalP>
    ),
  },
  {
    id: "disclaimer",
    number: "10",
    title: "Disclaimer",
    content: (
      <LegalP>
        Our Services are offered for guidance, reflection, and educational purposes only. Readings and consultations
        reflect interpretation and tradition, and outcomes cannot be guaranteed. You remain responsible for your own
        decisions, and we encourage you to use independent judgment — and to consult a qualified professional — for
        medical, legal, financial, or psychological matters.
      </LegalP>
    ),
  },
  {
    id: "limitation-of-liability",
    number: "11",
    title: "Limitation of Liability",
    content: (
      <LegalP>
        To the fullest extent permitted by law, Align Aura and its practitioners will not be liable for any indirect,
        incidental, or consequential damages arising from your use of our website or Services, or from decisions
        made based on guidance received through them. Our total liability for any claim relating to our Services is
        limited to the amount you paid for the Service in question.
      </LegalP>
    ),
  },
  {
    id: "changes-to-services-or-terms",
    number: "12",
    title: "Changes to Services or Terms",
    content: (
      <LegalP>
        We may update these Terms, or change, suspend, or discontinue any part of our Services, at any time. When we
        make material changes to these Terms, we&rsquo;ll update the &ldquo;Last updated&rdquo; date at the top of
        this page. Continuing to use our Services after changes are posted means you accept the updated Terms.
      </LegalP>
    ),
  },
  {
    id: "termination",
    number: "13",
    title: "Termination",
    content: (
      <LegalP>
        We reserve the right to decline, cancel, or discontinue Services to any individual, at our discretion — for
        example, in cases of misuse, abusive conduct, or breach of these Terms. You&rsquo;re welcome to stop using
        our Services at any time.
      </LegalP>
    ),
  },
  {
    id: "governing-law",
    number: "14",
    title: "Governing Law",
    content: (
      <LegalP>
        These Terms are governed by the laws applicable in the jurisdiction in which Align Aura operates, without
        regard to conflict-of-law principles. Any dispute arising from these Terms or our Services will be handled
        in accordance with those laws.
      </LegalP>
    ),
  },
  {
    id: "contact",
    number: "15",
    title: "Contact Us",
    content: (
      <>
        <LegalP>If you have questions about these Terms, we&rsquo;d love to hear from you.</LegalP>
        <LegalSubheading>Email</LegalSubheading>
        <LegalP>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-primary-light underline-offset-4 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </LegalP>
      </>
    ),
  },
];

const TOC_ITEMS: LegalTocItem[] = SECTIONS.map(({ id, title }) => ({ id, title }));

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Terms of Service"
      description="The terms that govern your use of the Align Aura website, bookings, and offerings — written plainly, and easy to come back to."
      lastUpdated={LAST_UPDATED}
      tocItems={TOC_ITEMS}
    >
      <LegalSections sections={SECTIONS} />
    </LegalPageLayout>
  );
}
