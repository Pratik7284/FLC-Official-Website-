import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../content/projects';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ResilientImage from '../components/ui/ResilientImage';
import ContactCTA from '../components/sections/ContactCTA';

export default function CaseStudiesPage() {
  usePageSEO({
    title: 'Case Studies | Four Leaf Clover Media Solutions LLP',
    description:
      'Review candidate multi-touch healthcare communication case-study architectures from Four Leaf Clover Media Solutions LLP.',
    path: '/case-studies',
  });

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs
            items={[{ label: 'Our Work', to: '/work' }, { label: 'Case Studies' }]}
            variant="dark"
          />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
              Campaign Architecture &amp; Case Studies
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              How Multi-Channel Healthcare Campaigns Come Together.
            </h1>
            <p className="text-base leading-relaxed text-[#A2ABA5]">
              The structured candidate case studies below illustrate FLC&apos;s end-to-end campaign methodology. Specific client names, verified completion figures, and outcome metrics are published only after formal client approval.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {CASE_STUDIES.map((cs, index) => (
            <article
              key={cs.slug}
              className="rounded-xl border border-[#111512]/12 bg-white p-7 sm:p-10 space-y-8"
            >
              <div className="border-b border-[#111512]/10 pb-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#555D57]">
                  <span className="font-mono tabular-nums font-semibold text-[#386933]">
                    0{index + 1}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.statusLabel}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {cs.title}
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-[#555D57] sm:text-base">
                  {cs.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Objective
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555D57]">{cs.objective}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Challenge
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555D57]">{cs.challenge}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Strategy
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555D57]">{cs.strategy}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Execution
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555D57]">{cs.execution}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 border-t border-[#111512]/10 pt-6 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Media Channels &amp; Touchpoints
                  </h3>
                  <p className="text-sm leading-relaxed text-[#111512]">
                    {cs.channels.join(' · ')}
                  </p>
                </div>
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                    Results &amp; Governance
                  </h3>
                  <p className="text-sm leading-relaxed text-[#555D57]">{cs.resultsNote}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {cs.galleryImages.map((img) => (
                  <div
                    key={img.src}
                    className="aspect-[16/10] overflow-hidden rounded-lg bg-[#ECEAE3] p-4"
                  >
                    <ResilientImage
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#386933] hover:underline"
                >
                  <span>Discuss a Structured Campaign Plan</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCTA variant="dark" />
    </div>
  );
}
