import type { Metadata } from "next";
import Link from "next/link";
import LegalHero from "@/components/sections/LegalHero";

export const metadata: Metadata = {
  title: "Terms & Conditions | Panacea IT Services",
  description:
    "Terms & Conditions for Panacea IT Services Pvt. Ltd. website and services.",
};

const lastUpdated = "November 30, 2026";

const toc = [
  { id: "introduction", label: "1. Introduction" },
  { id: "acceptance", label: "2. Acceptance of Terms" },
  { id: "website-usage", label: "3. Website Usage" },
  { id: "services", label: "4. Services and Offerings" },
  { id: "user-responsibilities", label: "5. User Responsibilities" },
  { id: "intellectual-property", label: "6. Intellectual Property Rights" },
  { id: "content-accuracy", label: "7. Website Content and Accuracy" },
  { id: "third-party-links", label: "8. Third-Party Links" },
  { id: "limitation-liability", label: "9. Limitation of Liability" },
  { id: "indemnification", label: "10. Indemnification" },
  { id: "privacy", label: "11. Privacy and Data Protection" },
  { id: "changes", label: "12. Changes to These Terms" },
  { id: "governing-law", label: "13. Governing Law" },
  { id: "contact", label: "14. Contact Information" },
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

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <LegalHero
        breadcrumb="Terms & Conditions"
        title="Terms & Conditions"
        description="These Terms & Conditions govern your access to and use of the Panacea IT Services Pvt. Ltd. website and related services. By using our website, you agree to these terms."
        lastUpdated={lastUpdated}
        variant="terms"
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
                This website is operated by Panacea IT Services Pvt. Ltd.
                (&quot;Panacea&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). These
                Terms & Conditions (&quot;Terms&quot;) apply to your access to and use of
                www.panaceaitservices.com and any related content, features, or services.
              </p>
              <p>
                Please read these Terms carefully before using the website. If you do not agree
                with any part of these Terms, you should not use the website.
              </p>
            </Section>

            <Section id="acceptance" title="2. Acceptance of Terms">
              <p>
                By accessing or using the website, you confirm that you have read, understood, and
                agreed to be bound by these Terms and by our Privacy Policy. If you are using the
                website on behalf of an organisation, you represent that you are authorised to
                bind that organisation to these Terms.
              </p>
            </Section>

            <Section id="website-usage" title="3. Website Usage">
              <p>
                You may use the website for lawful purposes and in accordance with these Terms. You
                agree not to:
              </p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Use the website in any way that violates applicable laws or regulations.</li>
                <li>Attempt to gain unauthorised access to the website, servers, or networks.</li>
                <li>Interfere with the proper functioning or security of the website.</li>
                <li>Use automated tools to scrape, copy, or extract content without permission.</li>
                <li>Transmit any malicious code, spam, or harmful material.</li>
              </ul>
            </Section>

            <Section id="services" title="4. Services and Offerings">
              <p>
                Information on the website describes Panacea&apos;s services and capabilities for
                general informational purposes. Specific project scope, pricing, timelines, and
                deliverables are governed by separate agreements, proposals, or statements of
                work signed between Panacea and its clients.
              </p>
              <p>
                Nothing on the website constitutes a binding offer or guarantee of service
                availability.
              </p>
            </Section>

            <Section id="user-responsibilities" title="5. User Responsibilities">
              <p>When using the website or contacting us, you are responsible for:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Providing accurate and complete information in forms and communications.</li>
                <li>Maintaining the confidentiality of any credentials you may be given.</li>
                <li>Using the website in a manner that does not harm Panacea or other users.</li>
                <li>Ensuring that any content you submit does not infringe third-party rights.</li>
              </ul>
            </Section>

            <Section id="intellectual-property" title="6. Intellectual Property Rights">
              <p>
                The website design, branding, logos, text, graphics, and other materials are owned
                by Panacea or its licensors and are protected by applicable intellectual property
                laws. You may not copy, reproduce, modify, distribute, or create derivative works
                from these materials without prior written permission, except as permitted by law.
              </p>
            </Section>

            <Section id="content-accuracy" title="7. Website Content and Accuracy">
              <p>
                We aim to keep website information accurate and up to date, but we do not warrant
                that all content is complete, current, or error-free. Content may be changed or
                removed at any time without notice. You should verify important information with
                us before relying on it.
              </p>
            </Section>

            <Section id="third-party-links" title="8. Third-Party Links">
              <p>
                The website may include links to third-party websites or services. These links are
                provided for convenience and do not imply endorsement. We are not responsible for
                the content, availability, or privacy practices of third-party sites.
              </p>
            </Section>

            <Section id="limitation-liability" title="9. Limitation of Liability">
              <p>
                To the maximum extent permitted by applicable law, Panacea is not liable for any
                indirect, incidental, special, consequential, or punitive damages, or for any loss
                of profits, data, or business, arising out of or related to your use of the
                website. This section is subject to review and confirmation under applicable law.
              </p>
            </Section>

            <Section id="indemnification" title="10. Indemnification">
              <p>
                You agree to indemnify and hold harmless Panacea and its officers, employees, and
                partners from any claims, losses, or expenses arising from your misuse of the
                website, violation of these Terms, or infringement of any third-party rights.
              </p>
            </Section>

            <Section id="privacy" title="11. Privacy and Data Protection">
              <p>
                Your use of the website is also governed by our Privacy Policy, which explains how
                we collect and use personal information. Please review it at{" "}
                <Link href="/privacy-policy" className="font-medium text-blue-600 hover:underline">
                  /privacy-policy
                </Link>
                .
              </p>
            </Section>

            <Section id="changes" title="12. Changes to These Terms">
              <p>
                We may update these Terms from time to time. The updated version will be posted on
                this page with a revised &quot;Last updated&quot; date. Continued use of the
                website after changes are posted constitutes acceptance of the updated Terms.
              </p>
            </Section>

            <Section id="governing-law" title="13. Governing Law">
              <p>
                These Terms are governed by the laws applicable to Panacea&apos;s operations. The
                specific governing jurisdiction and venue should be confirmed by the company and
                qualified legal counsel before publication.
              </p>
            </Section>

            <Section id="contact" title="14. Contact Information">
              <p>
                If you have questions about these Terms, please contact us:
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
                  Registered office address and legal contact details to be confirmed by the
                  company.
                </p>
              </div>
              <p className="mt-4 text-sm text-slate-500">
                These terms are provided for informational purposes and do not constitute legal
                advice. Please have them reviewed by qualified legal counsel before relying on
                them.
              </p>
            </Section>


          </article>
        </div>
      </div>
    </main>
  );
}
