import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LegalSections, LegalP, LegalList, LegalSubheading, type LegalSectionData } from "@/components/legal/LegalContent";
import type { LegalTocItem } from "@/components/legal/LegalToc";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Align Aura collects, uses, and protects your information across our website, bookings, and offerings.",
};

const LAST_UPDATED = "August 14, 2026";
const CONTACT_EMAIL = "alignaurareadings@gmail.com";

const SECTIONS: LegalSectionData[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    content: (
      <>
        <LegalP>
          Align Aura (&ldquo;Align Aura,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) offers
          guidance, readings, and educational content rooted in Vedic wisdom. This Privacy Policy explains what
          information we collect when you visit our website or use our services, how we use that information, and
          the choices you have around it.
        </LegalP>
        <LegalP>
          By using our website or booking a session with us, you agree to the practices described in this policy. If
          you don&rsquo;t agree with something here, please reach out before continuing to use the site — we&rsquo;re
          happy to talk it through.
        </LegalP>
      </>
    ),
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information We Collect",
    content: (
      <LegalP>
        We collect information in two general ways: information you choose to share with us directly, and
        information collected automatically as you browse our website. Each is described in more detail below.
      </LegalP>
    ),
  },
  {
    id: "information-you-provide",
    number: "03",
    title: "Information You Provide",
    content: (
      <>
        <LegalP>
          When you contact us, book a session, subscribe to our newsletter, or otherwise interact directly with
          Align Aura, you may provide information such as:
        </LegalP>
        <LegalList
          items={[
            "Your name, email address, and phone number.",
            "Details you share in a contact form, booking request, or intake questionnaire — for example, your birth details for an astrology reading, or the topics you'd like to discuss in a consultation.",
            "Payment or billing details, where applicable, which are handled by our third-party payment processor rather than stored directly by us.",
            "Any other information you choose to include in messages, reviews, or testimonials you send us.",
          ]}
        />
        <LegalP>
          We only ask for what we reasonably need to provide the service you&rsquo;ve requested, and we ask that you
          share only what you&rsquo;re comfortable providing.
        </LegalP>
      </>
    ),
  },
  {
    id: "automatically-collected-information",
    number: "04",
    title: "Automatically Collected Information",
    content: (
      <>
        <LegalP>
          Like most websites, our site automatically collects certain technical information when you visit,
          including:
        </LegalP>
        <LegalList
          items={[
            "Device and browser information, such as browser type, operating system, and screen size.",
            "Usage information, such as the pages you view, how you arrived at our site, and how you interact with it.",
            "Approximate location, typically inferred from your IP address rather than precise GPS data.",
          ]}
        />
        <LegalP>
          This information helps us understand how the site is used, diagnose technical issues, and improve the
          overall experience.
        </LegalP>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    number: "05",
    title: "How We Use Information",
    content: (
      <>
        <LegalP>We use the information we collect to:</LegalP>
        <LegalList
          items={[
            "Respond to inquiries, schedule appointments, and deliver the readings or sessions you've requested.",
            "Send confirmations, reminders, and updates related to your bookings.",
            "Share newsletters or announcements, where you've opted in to receive them.",
            "Maintain, secure, and improve our website and offerings.",
            "Understand how visitors use our site so we can make it more useful over time.",
            "Meet legal or accounting obligations where relevant.",
          ]}
        />
      </>
    ),
  },
  {
    id: "cookies",
    number: "06",
    title: "Cookies & Similar Technologies",
    content: (
      <>
        <LegalP>
          Our website may use cookies and similar technologies to remember your preferences, understand site usage,
          and support core functionality. Cookies are small text files stored on your device by your browser.
        </LegalP>
        <LegalP>
          Most browsers let you control or disable cookies through their settings. If you choose to disable cookies,
          some parts of the site may not function as smoothly, though you&rsquo;ll still be able to browse and
          contact us.
        </LegalP>
      </>
    ),
  },
  {
    id: "how-we-share-information",
    number: "07",
    title: "How We Share Information",
    content: (
      <>
        <LegalP>
          We don&rsquo;t sell your personal information. We may share information in the following limited
          circumstances:
        </LegalP>
        <LegalList
          items={[
            "With service providers who help us run the business — for example, hosting, scheduling, email, or payment providers — solely to help deliver our services.",
            "If required to comply with a legal obligation, protect our rights, or respond to a valid request from a public authority.",
            "In connection with a business transition, such as a merger or sale of assets, where information may be transferred as part of that transaction.",
            "With your consent, for any other purpose we've disclosed to you at the time of collection.",
          ]}
        />
      </>
    ),
  },
  {
    id: "third-party-services",
    number: "08",
    title: "Third-Party Services",
    content: (
      <LegalP>
        Our website and booking process may rely on third-party services — such as scheduling tools, email
        providers, analytics platforms, or payment processors — to operate. These providers may collect information
        directly, governed by their own privacy policies. We encourage you to review the privacy practices of any
        third-party service linked from our site before sharing information with them.
      </LegalP>
    ),
  },
  {
    id: "data-security",
    number: "09",
    title: "Data Security",
    content: (
      <LegalP>
        We take reasonable steps to protect the information we collect from loss, misuse, and unauthorized access.
        That said, no method of transmission over the internet or method of electronic storage is completely secure,
        and we can&rsquo;t guarantee absolute security. If you have any concerns about the security of information
        you&rsquo;ve shared with us, please reach out and we&rsquo;ll do our best to help.
      </LegalP>
    ),
  },
  {
    id: "data-retention",
    number: "10",
    title: "Data Retention",
    content: (
      <LegalP>
        We retain personal information for as long as it&rsquo;s reasonably needed to fulfil the purposes described
        in this policy — for example, to provide ongoing services, respond to your requests, or meet legal and
        accounting requirements. When information is no longer needed, we take reasonable steps to delete or
        anonymize it.
      </LegalP>
    ),
  },
  {
    id: "your-privacy-rights",
    number: "11",
    title: "Your Privacy Rights",
    content: (
      <>
        <LegalP>
          Depending on where you&rsquo;re located, you may have rights regarding your personal information, which
          can include the ability to:
        </LegalP>
        <LegalList
          items={[
            "Request access to the personal information we hold about you.",
            "Ask us to correct inaccurate or incomplete information.",
            "Request that we delete your personal information, subject to certain exceptions.",
            "Opt out of marketing communications at any time.",
            "Ask us how your information has been used or shared.",
          ]}
        />
        <LegalP>
          To exercise any of these rights, contact us using the details below. We&rsquo;ll respond within a
          reasonable timeframe and let you know if we need to verify your identity first.
        </LegalP>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    number: "12",
    title: "Children's Privacy",
    content: (
      <LegalP>
        Our website and services are intended for adults and are not directed at children. We do not knowingly
        collect personal information from children. If you believe a child has provided us with personal
        information, please contact us so we can address it promptly.
      </LegalP>
    ),
  },
  {
    id: "external-links",
    number: "13",
    title: "External Links",
    content: (
      <LegalP>
        Our website may contain links to external sites we don&rsquo;t operate or control, including social media
        platforms and partner resources. We aren&rsquo;t responsible for the privacy practices or content of those
        third-party sites, and we encourage you to review their policies before sharing any information with them.
      </LegalP>
    ),
  },
  {
    id: "changes",
    number: "14",
    title: "Changes to This Privacy Policy",
    content: (
      <LegalP>
        We may update this Privacy Policy from time to time to reflect changes in our practices or for other
        operational, legal, or regulatory reasons. When we do, we&rsquo;ll revise the &ldquo;Last updated&rdquo; date
        at the top of this page. We encourage you to review this page periodically to stay informed.
      </LegalP>
    ),
  },
  {
    id: "contact",
    number: "15",
    title: "Contact Us",
    content: (
      <>
        <LegalP>
          If you have questions about this Privacy Policy or how we handle your information, we&rsquo;d love to
          hear from you.
        </LegalP>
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      description="A clear explanation of how Align Aura collects, uses, and protects your information across our website, bookings, and offerings."
      lastUpdated={LAST_UPDATED}
      tocItems={TOC_ITEMS}
    >
      <LegalSections sections={SECTIONS} />
    </LegalPageLayout>
  );
}
