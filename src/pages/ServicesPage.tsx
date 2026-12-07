import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../content/services';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ContactCTA from '../components/sections/ContactCTA';

type GroupFilter = 'all' | 'strategy' | 'production' | 'channels';

const GROUP_MAPPING: Record<string, Exclude<GroupFilter, 'all'>> = {
  'integrated-campaigns': 'strategy',
  'custom-engagement': 'strategy',
  'video-production': 'production',
  'print-publishing': 'production',
  'television-broadcast': 'channels',
  'radio-podcasts': 'channels',
  'digital-social': 'channels',
  'cinema-activations': 'channels',
  'on-ground-activations': 'channels',
};

export default function ServicesPage() {
  const [filter, setFilter] = useState<GroupFilter>('all');

  usePageSEO({
    title: 'Services & Capabilities | Four Leaf Clover Media Solutions LLP',
    description:
      'Explore FLC Media Solutions 360-degree capabilities across integrated campaigns, video & 3D animation, TV, print publishing, radio, podcasts, digital, cinema, and on-ground activations.',
    path: '/services',
  });

  const filtered = SERVICES.filter((s) =>
    filter === 'all' ? true : GROUP_MAPPING[s.slug] === filter,
  );

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs items={[{ label: 'Services' }]} variant="dark" />
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
                360-Degree Media Capabilities
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                One Vision. Multiple Touchpoints.
              </h1>
              <p className="text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
                Every capability below can be commissioned independently or orchestrated as a unified healthcare and corporate communication programme.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#131815] p-1">
              {[
                { key: 'all', label: 'All Capabilities' },
                { key: 'strategy', label: 'Strategy & Engagement' },
                { key: 'production', label: 'Video & Publishing' },
                { key: 'channels', label: 'Media & Activations' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key as GroupFilter)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    filter === tab.key
                      ? 'bg-[#4B9347] text-white'
                      : 'text-[#A2ABA5] hover:text-[#F7F6F2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="space-y-6">
            {filtered.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group grid grid-cols-1 gap-6 rounded-xl border border-[#111512]/10 bg-white p-7 transition-colors hover:border-[#4B9347] lg:grid-cols-12 lg:items-center lg:p-9"
              >
                <div className="lg:col-span-5 space-y-2.5">
                  <span className="font-mono text-xs tabular-nums text-[#386933]">
                    {service.index}.
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#111512] group-hover:text-[#386933]">
                    {service.title}
                  </h2>
                  <p className="text-sm font-medium text-[#555D57]">{service.tagline}</p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm leading-relaxed text-[#555D57]">{service.summary}</p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#111512]/75">
                    {service.formats.slice(0, 3).map((fmt, idx) => (
                      <span key={fmt} className="inline-flex items-center gap-2.5">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{fmt}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#386933] group-hover:underline">
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA variant="dark" />
    </div>
  );
}
