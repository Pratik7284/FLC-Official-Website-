import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../content/company';
import { SERVICES } from '../content/services';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ContactCTA from '../components/sections/ContactCTA';

export default function AboutPage() {
  usePageSEO({
    title: 'About Us | Four Leaf Clover Media Solutions LLP',
    description:
      'Discover the philosophy behind Four Leaf Clover Media Solutions LLP — Rarity in Every Idea, our mission and vision, and our integrated healthcare communication approach.',
    path: '/about',
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs items={[{ label: 'About Us' }]} variant="dark" />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
              About Four Leaf Clover
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Rarity in Every Idea.
            </h1>
            <p className="text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
              {COMPANY.legalName} is an integrated 360-degree media solutions and healthcare communication company built on a simple conviction: meaningful ideas create lasting human connection.
            </p>
          </div>
        </div>
      </section>

      {/* Four Leaf Clover Philosophy */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance">
                The Four Leaf Clover Philosophy
              </h2>
              <div className="inline-block rounded-lg border border-[#111512]/10 bg-white p-5">
                <img
                  src={COMPANY.assets.logoPrimary}
                  alt="Four Leaf Clover official logo"
                  className="h-14 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {COMPANY.brandStoryParagraphs.map((para, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#555D57]">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#131815] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
                Mission &amp; Vision
              </p>
              <blockquote className="font-display text-2xl font-medium leading-snug text-balance sm:text-3xl lg:text-4xl">
                &ldquo;{COMPANY.missionVision}&rdquo;
              </blockquote>
              <p className="max-w-2xl text-base leading-relaxed text-[#A2ABA5]">
                {COMPANY.missionSupport}
              </p>
            </div>
            <div className="lg:col-span-4 rounded-xl border border-[#F7F6F2]/12 bg-[#0B0E0C] p-6 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
                Who We Partner With
              </p>
              <ul className="space-y-2 text-sm text-[#F7F6F2]/90">
                {COMPANY.audiences.map((audience) => (
                  <li key={audience} className="border-b border-[#F7F6F2]/8 pb-2 last:border-b-0 last:pb-0">
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach & Integrated Capabilities */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
              Our Approach
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Beyond Single-Channel Production.
            </h2>
            <p className="text-base leading-relaxed text-[#555D57]">
              FLC approaches every engagement as an integrated communication journey—aligning ideation, scripting, medical and ethical sensitivity, multi-language production, and multi-platform distribution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group rounded-xl border border-[#111512]/10 bg-white p-6 transition-colors hover:border-[#4B9347]"
              >
                <span className="font-mono text-xs tabular-nums text-[#386933]">
                  {service.index}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#111512] group-hover:text-[#386933]">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#555D57]">
                  {service.tagline}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#111512]/12 bg-white p-6 sm:p-8">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-semibold text-[#111512]">
                People Behind Four Leaf Clover
              </h3>
              <p className="text-sm text-[#555D57]">
                View our leadership and production portrait gallery.
              </p>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111512] px-5 py-2.5 text-xs font-semibold text-[#F7F6F2] transition-colors hover:bg-[#386933]"
            >
              <span>View Our Team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA variant="dark" />
    </div>
  );
}
