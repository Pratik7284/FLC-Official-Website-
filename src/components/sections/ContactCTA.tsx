import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { COMPANY } from '../../content/company';

interface ContactCTAProps {
  variant?: 'dark' | 'light';
}

export default function ContactCTA({ variant = 'dark' }: ContactCTAProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className={
        isDark
          ? 'border-t border-[#F7F6F2]/10 bg-[#131815] text-[#F7F6F2]'
          : 'border-t border-[#111512]/10 bg-[#ECEAE3] text-[#111512]'
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-wider text-[#5AA855] uppercase">
              Start a Campaign Conversation
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Have an Idea? Let&apos;s Make It Meaningful.
            </h2>
            <p className={`max-w-xl text-base leading-relaxed ${isDark ? 'text-[#A2ABA5]' : 'text-[#555D57]'}`}>
              Let&apos;s create communication that educates, empowers and engages across every channel your audience trusts.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#4B9347] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5AA855]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border px-5 py-3.5 text-sm font-semibold transition-colors ${
                isDark
                  ? 'border-[#F7F6F2]/20 text-[#F7F6F2] hover:bg-[#19201C]'
                  : 'border-[#111512]/20 text-[#111512] hover:bg-[#F7F6F2]'
              }`}
            >
              <MessageCircle className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
