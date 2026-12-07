import type { Metadata } from "next";
import LegalHero from "@/components/sections/LegalHero";

export const metadata: Metadata = {
  title: "Privacy Policy | Panacea IT Services",
  description:
    "Privacy Policy for Panacea IT Services Pvt. Ltd. — how we collect, use, and protect your personal information.",
};

const lastUpdated = "November 30, 2026";

const toc = [
  { id: "introduction", label: "1. Introduction" },
  { id: "information-we-collect", label: "2. Information We Collect" },
  { id: "how-we-use", label: "3. How We Use Your Information" },
  { id: "cookies", label: "4. Cookies and Tracking Technologies" },
  { id: "data-sharing", label: "5. Data Sharing and Third Parties" },
  { id: "data-security", label: "6. Data Security" },
  { id: "data-retention", label: "7. Data Retention" },
  { id: "your-rights", label: "8. Your Privacy Rights" },
  { id: "third-party-links", label: "9. Third-Party Links" },
  { id: "changes", label: "10. Changes to This Privacy Policy" },
  { id: "contact", label: "11. Contact Us" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mt-10 mb-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
        {title}
      </h2>
      <div className="space-y-4 text-base leading-7 text-slate-600 md:text-lg md:leading-8">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <LegalHero
        breadcrumb="Privacy Policy"
        title="Privacy Policy"
        description="This Privacy Policy explains how Panacea IT Services Pvt. Ltd. (&quot;Panacea&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, stores, and protects your personal information when you visit our website or interact with our services."
        lastUpdated={lastUpdated}
        variant="privacy"
      />

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                On this page
              </p>
              <nav aria-label="Table of contents" className="mt-3">
                <ul className="space-y-1.5 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-3 py-1.5 text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

          </aside>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <Section id="introduction" title="1. Introduction">
              <p>
                Panacea IT Services Pvt. Ltd. (&quot;Panacea&quot;, &quot;we&quot;, &quot;us&quot;,
                or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy
                describes how we collect, use, disclose, and safeguard your information when you
                visit <span className="font-medium text-slate-800">www.panaceaitservices.com</span>,
                use our services, or otherwise interact with us.
              </p>
              <p>
                By accessing or using our website, you agree to the collection and use of
                information in accordance with this policy. If you do not agree with any part of
                this policy, please do not use our website.
              </p>
            </Section>

            <Section id="information-we-collect" title="2. Information We Collect">
              <p>We may collect the following categories of information:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <span className="font-medium text-slate-800">Contact information</span> — name,
                  email address, phone number, and message content submitted through our contact,
                  quote, or inquiry forms.
                </li>
                <li>
                  <span className="font-medium text-slate-800">Account / business information</span>{" "}
                  — company name, role, and project details you choose to share with us.
                </li>
                <li>
                  <span className="font-medium text-slate-800">Usage data</span> — pages viewed,
                  time spent, referring URLs, device type, browser, operating system, and
                  approximate location collected through analytics tools such as Google Analytics 4.
                </li>
                <li>
                  <span className="font-medium text-slate-800">Technical data</span> — IP address,
                  cookies, and similar identifiers used to operate and secure the website.
                </li>
              </ul>
              <p>
                We collect information directly from you when you submit a form, and automatically
                when you browse our website.
              </p>
            </Section>

            <Section id="how-we-use" title="3. How We Use Your Information">
              <p>We use the information we collect to:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Respond to your inquiries, quote requests, and support messages.</li>
                <li>Deliver, maintain, and improve our website and services.</li>
                <li>Understand how visitors use our website and improve user experience.</li>
                <li>Send relevant updates or marketing communications where you have opted in.</li>
                <li>Comply with legal, regulatory, and contractual obligations.</li>
                <li>Detect, prevent, and address fraud, security, or technical issues.</li>
              </ul>
            </Section>

            <Section id="cookies" title="4. Cookies and Tracking Technologies">
              <p>
                We use cookies and similar tracking technologies to operate the website, remember
                your preferences, and analyse traffic. Cookies are small text files stored on your
                device.
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <span className="font-medium text-slate-800">Essential cookies</span> — required
                  for the website to function correctly.
                </li>
                <li>
                  <span className="font-medium text-slate-800">Analytics cookies</span> — help us
                  understand how visitors interact with the website (e.g., Google Analytics 4).
                </li>
                <li>
                  <span className="font-medium text-slate-800">Preference cookies</span> — remember
                  choices you make, such as language or region.
                </li>
              </ul>
              <p>
                You can control or disable cookies through your browser settings. Disabling certain
                cookies may affect website functionality.
              </p>
            </Section>

            <Section id="data-sharing" title="5. Data Sharing and Third Parties">
              <p>
                We do not sell your personal information. We may share information with trusted
                third parties who help us operate our business, including:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Hosting and infrastructure providers.</li>
                <li>Analytics providers (such as Google Analytics).</li>
                <li>Email and communication service providers.</li>
                <li>Professional advisors and legal authorities where required by law.</li>
              </ul>
              <p>
                These parties are permitted to use your information only as necessary to perform
                services on our behalf and are expected to maintain appropriate confidentiality and
                security.
              </p>
            </Section>

            <Section id="data-security" title="6. Data Security">
              <p>
                We implement reasonable technical and organisational measures to protect your
                personal information against unauthorised access, alteration, disclosure, or
                destruction. However, no method of transmission over the internet or electronic
                storage is completely secure, and we cannot guarantee absolute security.
              </p>
            </Section>

            <Section id="data-retention" title="7. Data Retention">
              <p>
                We retain personal information only for as long as necessary to fulfil the purposes
                for which it was collected, including to satisfy legal, accounting, or reporting
                requirements. When information is no longer needed, we take reasonable steps to
                delete or anonymise it.
              </p>
            </Section>

            <Section id="your-rights" title="8. Your Privacy Rights">
              <p>
                Depending on your location, you may have rights regarding your personal information,
                including the right to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Access the personal information we hold about you.</li>
                <li>Request correction of inaccurate or incomplete information.</li>
                <li>Request deletion of your personal information.</li>
                <li>Object to or restrict certain processing of your information.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Request a copy of your information in a portable format.</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us using the details in the Contact
                Us section. We will respond within a reasonable timeframe and in accordance with
                applicable law.
              </p>
            </Section>

            <Section id="third-party-links" title="9. Third-Party Links">
              <p>
                Our website may contain links to third-party websites. We are not responsible for
                the privacy practices or content of those websites. We encourage you to review the
                privacy policies of any third-party sites you visit.
              </p>
            </Section>

            <Section id="changes" title="10. Changes to This Privacy Policy">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our
                practices or legal requirements. The updated version will be posted on this page
                with a revised &quot;Last updated&quot; date. We encourage you to review this
                policy periodically.
              </p>
            </Section>

            <Section id="contact" title="11. Contact Us">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or
                our data practices, please contact us:
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-semibold text-slate-800">Panacea IT Services Pvt. Ltd.</p>
                <p className="mt-2">
                  Email:{" "}
                  <a
                    href="mailto:contact@panaceaitservices.com"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    contact@panaceaitservices.com
                  </a>
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Registered office address and data protection contact details to be confirmed by
                  the company.
                </p>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                This policy is provided for informational purposes and does not constitute legal
                advice. Please have it reviewed by qualified legal counsel before relying on it.
              </p>
            </Section>


          </article>
        </div>
      </div>
    </main>
  );
}
