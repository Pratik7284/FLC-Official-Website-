import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../content/services';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ResilientImage from '../components/ui/ResilientImage';
import ContactCTA from '../components/sections/ContactCTA';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  usePageSEO({
    title: service
      ? `${service.title} | Four Leaf Clover Media Solutions LLP`
      : 'Service Not Found | Four Leaf Clover Media Solutions LLP',
    description: service
      ? service.summary
      : 'Explore integrated media and healthcare communication services from Four Leaf Clover Media Solutions LLP.',
    path: `/services/${slug}`,
    jsonLd: service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          provider: {
            '@type': 'Organization',
            name: 'Four Leaf Clover Media Solutions LLP',
          },
        }
      : undefined,
  });

  if (!service) {
    return (
      <section className="bg-[#0B0E0C] px-4 py-24 text-center text-[#F7F6F2]">
        <div className="mx-auto max-w-xl space-y-5">
          <h1 className="font-display text-3xl font-semibold">Service Not Found</h1>
          <p className="text-sm text-[#A2ABA5]">
            The requested capability page could not be located. Browse our complete 360-degree services directory below.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-[#4B9347] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = service.relatedSlugs
    .map((relSlug) => SERVICES.find((s) => s.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div>
      {/* Service Hero */}
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs
            items={[{ label: 'Services', to: '/services' }, { label: service.shortTitle }]}
            variant="dark"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <span className="font-mono text-xs tabular-nums text-[#5AA855]">
                Service Vertical {service.index} / 09
              </span>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                {service.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
                {service.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#4B9347] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5AA855]"
              >
                <span>Enquire About {service.shortTitle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction & Capabilities */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Overview &amp; Strategic Role
              </h2>
              <p className="text-base leading-relaxed text-[#555D57] sm:text-lg">
                {service.introduction}
              </p>

              <div className="pt-4">
                <h3 className="font-display text-xl font-semibold text-[#111512]">
                  Key Capabilities
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 border-b border-[#111512]/8 pb-3.5 text-sm leading-relaxed text-[#111512]/90 last:border-b-0"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#386933]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.workflowNotes && (
                <div className="rounded-xl border border-[#111512]/12 bg-white p-5 text-xs leading-relaxed text-[#555D57]">
                  <strong className="font-semibold text-[#111512]">Editorial &amp; Compliance Note:</strong>{' '}
                  {service.workflowNotes}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#111512]/10 bg-white p-7 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                  Formats &amp; Deliverables
                </p>
                <ul className="space-y-3">
                  {service.formats.map((format, idx) => (
                    <li
                      key={format}
                      className="flex items-baseline gap-3 text-sm font-medium text-[#111512]"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#386933]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{format}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.featuredImage && (
                <div className="rounded-xl border border-[#111512]/10 bg-white p-5 space-y-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F7F6F2] p-3">
                    <ResilientImage
                      src={service.featuredImage}
                      alt={service.featuredImageAlt || service.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#555D57]">
                    {service.featuredImageAlt}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#131815] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex items-center justify-between border-b border-[#F7F6F2]/10 pb-5">
            <h2 className="font-display text-2xl font-semibold">
              Complementary Capabilities
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5AA855] hover:underline"
            >
              <span>All Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group rounded-xl border border-[#F7F6F2]/10 bg-[#0B0E0C] p-6 transition-colors hover:border-[#5AA855]"
              >
                <span className="font-mono text-xs tabular-nums text-[#5AA855]">
                  {rel.index}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#F7F6F2] group-hover:text-[#5AA855]">
                  {rel.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A2ABA5]">
                  {rel.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA variant="light" />
    </div>
  );
}
