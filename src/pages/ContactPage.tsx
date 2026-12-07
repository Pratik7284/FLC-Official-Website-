import { Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../content/company';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import EnquiryForm from '../components/forms/EnquiryForm';

export default function ContactPage() {
  usePageSEO({
    title: 'Contact Us | Four Leaf Clover Media Solutions LLP',
    description:
      'Connect with Four Leaf Clover Media Solutions LLP via WhatsApp (+91 98204 32504), email (anusha@flcmediasolutions.com), or our campaign enquiry form.',
    path: '/contact',
  });

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} variant="dark" />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
              Start a Conversation
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Have an Idea? Let&apos;s Make It Meaningful.
            </h1>
            <p className="text-base leading-relaxed text-[#A2ABA5]">
              Reach out to discuss integrated healthcare communication, multi-channel production, publishing, or regional awareness campaigns.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#111512]/10 bg-white p-7 space-y-6">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Direct Contact
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#111512]">
                    {COMPANY.legalName}
                  </h2>
                </div>

                <div className="space-y-4 border-t border-[#111512]/10 pt-5">
                  <a
                    href={COMPANY.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-lg border border-[#111512]/10 p-4 transition-colors hover:border-[#4B9347] hover:bg-[#F7F6F2]"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#386933]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#555D57]">WhatsApp Business</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#111512]">
                        {COMPANY.contact.whatsappDisplay}
                      </p>
                      <p className="mt-1 text-xs text-[#386933]">Click to chat on WhatsApp</p>
                    </div>
                  </a>

                  <a
                    href={COMPANY.contact.mailtoUrl}
                    className="flex items-start gap-3.5 rounded-lg border border-[#111512]/10 p-4 transition-colors hover:border-[#4B9347] hover:bg-[#F7F6F2]"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#386933]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#555D57]">Email</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#111512]">
                        {COMPANY.contact.email}
                      </p>
                      <p className="mt-1 text-xs text-[#386933]">Send direct email</p>
                    </div>
                  </a>
                </div>

                <div className="flex items-start gap-3 rounded-lg bg-[#ECEAE3] p-4 text-xs leading-relaxed text-[#555D57]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#386933]" aria-hidden="true" />
                  <p>
                    FLC Media Solutions is a corporate communication agency, not a medical clinic or healthcare provider. Please avoid sharing private patient medical records.
                  </p>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#111512]/10 bg-white p-7 sm:p-9">
                <div className="mb-6 space-y-1.5">
                  <h2 className="font-display text-2xl font-semibold text-[#111512]">
                    Campaign Enquiry Form
                  </h2>
                  <p className="text-sm text-[#555D57]">
                    Share your objectives and preferred media channels below.
                  </p>
                </div>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
