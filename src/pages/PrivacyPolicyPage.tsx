import { COMPANY } from '../content/company';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy & Safeguards | Four Leaf Clover Media Solutions LLP',
    description:
      'Privacy notice, data handling practices, and healthcare communication safeguards for Four Leaf Clover Media Solutions LLP.',
    path: '/privacy-policy',
  });

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} variant="dark" />
          <h1 className="font-display text-4xl font-semibold tracking-tight">
            Privacy Policy &amp; Communication Safeguards
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-4xl space-y-8 px-4 py-16 text-sm leading-relaxed text-[#555D57] sm:px-6 lg:px-8">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#111512]">
              1. Information Collected via Website Enquiries
            </h2>
            <p>
              When you submit a campaign enquiry through this website, {COMPANY.legalName} collects only the business contact details you provide (such as your name, work email address, organisation name, optional phone number, service interest, and message) for the sole purpose of responding to your enquiry.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#111512]">
              2. Healthcare &amp; Patient Privacy Safeguard
            </h2>
            <p>
              {COMPANY.legalName} operates exclusively as an integrated media and communication agency and does not provide individual medical diagnosis or clinical treatment. Visitors must not submit patient medical histories, diagnostic records, or personal health data through the website enquiry form or WhatsApp links.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#111512]">
              3. Third-Party Links &amp; External Channels
            </h2>
            <p>
              Clicking the WhatsApp or email links opens your chosen external messaging or mail application directly. Any communication sent via those platforms is governed by your relationship with the respective service provider.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#111512]">
              4. Contact Regarding Privacy
            </h2>
            <p>
              For questions about information submitted through this website or to request removal of an enquiry record, contact{' '}
              <a
                href={COMPANY.contact.mailtoUrl}
                className="font-semibold text-[#386933] hover:underline"
              >
                {COMPANY.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
