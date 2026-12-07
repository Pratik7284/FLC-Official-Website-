import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { COMPANY } from '../content/company';
import { SERVICES, TOUCHPOINTS_360 } from '../content/services';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../content/projects';
import { usePageSEO } from '../lib/seo';
import ColdEmailCrowdHero from '../components/ui/cold-email-crowd-hero';
import ResilientImage from '../components/ui/ResilientImage';
import ContactCTA from '../components/sections/ContactCTA';

export default function HomePage() {
  const [activeTouchpointId, setActiveTouchpointId] = useState<string>(TOUCHPOINTS_360[0].id);
  const [workFilter, setWorkFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  usePageSEO({
    title: 'Four Leaf Clover Media Solutions LLP | Educate, Empower, Engage',
    description:
      'Four Leaf Clover Media Solutions LLP is an integrated 360-degree media and healthcare communication agency creating campaigns that educate, empower, and engage.',
    path: '/',
  });

  const activeTouchpoint =
    TOUCHPOINTS_360.find((t) => t.id === activeTouchpointId) || TOUCHPOINTS_360[0];
  const activeTouchpointService =
    SERVICES.find((s) => s.slug === activeTouchpoint.slug) || SERVICES[0];

  const categories = ['All', 'Publishing', 'Doctor Engagement', 'On-Ground & Awareness'];
  const featuredItems = PORTFOLIO_PROJECTS.filter((item) =>
    workFilter === 'All' ? true : item.category === workFilter,
  ).slice(0, 6);

  return (
    <div>
      {/* 1. CINEMATIC ANIMATED CROWD HERO */}
      <ColdEmailCrowdHero />

      {/* 2. BRAND INTRODUCTION — RARITY IN EVERY IDEA */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                Brand Philosophy
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Rarity in Every Idea.
              </h2>
              <div className="inline-block rounded-lg border border-[#111512]/10 bg-white p-5">
                <img
                  src={COMPANY.assets.logoPrimary}
                  alt="Four Leaf Clover official brand emblem"
                  className="h-14 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {COMPANY.brandStoryParagraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[#555D57] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="rounded-xl border border-[#111512]/12 bg-white p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                  Mission &amp; Vision
                </p>
                <blockquote className="mt-3 font-display text-xl font-medium leading-snug text-[#111512] sm:text-2xl">
                  &ldquo;{COMPANY.missionVision}&rdquo;
                </blockquote>
                <div className="mt-5">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#386933] transition-colors hover:text-[#111512]"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTEGRATED 360-DEGREE SOLUTIONS */}
      <section className="bg-[#131815] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
              Integrated 360-Degree Solutions
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              One Vision. Multiple Touchpoints. Meaningful Impact.
            </h2>
            <p className="text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
              FLC is built to plan, produce, and distribute cohesive communication campaigns—connecting twelve distinct touchpoints so every channel amplifies the same human message.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Touchpoint Selector Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
              {TOUCHPOINTS_360.map((tp, idx) => {
                const isActive = tp.id === activeTouchpoint.id;
                return (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => setActiveTouchpointId(tp.id)}
                    className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                      isActive
                        ? 'border-[#5AA855] bg-[#19201C] text-[#F7F6F2]'
                        : 'border-[#F7F6F2]/10 bg-[#0B0E0C]/60 text-[#A2ABA5] hover:border-[#F7F6F2]/25 hover:text-[#F7F6F2]'
                    }`}
                  >
                    <span className="font-mono text-xs tabular-nums text-[#5AA855]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-3 text-sm font-semibold leading-snug">
                      {tp.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Touchpoint Detail Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#F7F6F2]/12 bg-[#0B0E0C] p-7 sm:p-9 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#F7F6F2]/10 pb-4">
                  <span className="text-xs font-medium text-[#5AA855]">
                    Connected Channel Architecture
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#A2ABA5]">
                    {activeTouchpointService.index} / 09
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#F7F6F2]">
                  {activeTouchpoint.label}
                </h3>

                <p className="text-sm font-medium text-[#5AA855]">
                  Part of {activeTouchpointService.title}
                </p>

                <p className="text-sm leading-relaxed text-[#A2ABA5]">
                  {activeTouchpointService.introduction}
                </p>

                <ul className="space-y-2 pt-2">
                  {activeTouchpointService.capabilities.slice(0, 3).map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F7F6F2]/85"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5AA855]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#F7F6F2]/10 pt-5">
                <Link
                  to={`/services/${activeTouchpointService.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#5AA855] transition-colors hover:text-[#F7F6F2]"
                >
                  <span>Explore {activeTouchpointService.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR EXPERTISE — ASYMMETRIC EDITORIAL SERVICE SHOWCASE */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111512]/10 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
                Our Expertise
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Nine Integrated Service Verticals.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-sm font-semibold text-[#111512] transition-colors hover:text-[#386933]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {SERVICES.map((service, idx) => {
              // Asymmetric spans to avoid repetitive 3-col monotony
              const spanClass =
                idx === 0 || idx === 3 || idx === 8
                  ? 'md:col-span-7'
                  : 'md:col-span-5';
              const isPublishingSpotlight = service.slug === 'print-publishing' && service.featuredImage;

              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className={`group flex flex-col justify-between rounded-xl border border-[#111512]/10 bg-white p-7 transition-colors hover:border-[#4B9347] ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-[#386933]">
                        {service.index}.
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#555D57] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#386933]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#111512] group-hover:text-[#386933]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#555D57]">
                      {service.summary}
                    </p>
                  </div>

                  {isPublishingSpotlight && (
                    <div className="mt-6 grid grid-cols-1 items-center gap-4 rounded-lg bg-[#F7F6F2] p-4 sm:grid-cols-12">
                      <div className="sm:col-span-4 aspect-[3/4] overflow-hidden rounded bg-white">
                        <ResilientImage
                          src={service.featuredImage!}
                          alt={service.featuredImageAlt || service.title}
                          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="sm:col-span-8 space-y-1.5">
                        <p className="text-xs font-semibold text-[#386933]">
                          Supplied FLC Publishing Portfolio
                        </p>
                        <p className="text-xs leading-relaxed text-[#555D57]">
                          Includes hardcover books for doctors, financial literacy volumes, and Ask Your Doctor editorial columns.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#111512]/8 pt-4 text-xs text-[#555D57]">
                    {service.formats.slice(0, 3).map((fmt, fIdx) => (
                      <span key={fmt} className="inline-flex items-center gap-2.5">
                        {fIdx > 0 && <span aria-hidden="true">·</span>}
                        <span>{fmt}</span>
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK — SUPPLIED PORTFOLIO SHOWCASE */}
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F7F6F2]/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
                Featured Work &amp; Formats
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Authentic Artifacts &amp; Campaign Models.
              </h2>
              <p className="text-sm leading-relaxed text-[#A2ABA5]">
                Featuring FLC-branded publishing artifacts alongside structured candidate campaign frameworks from our company profile.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#131815] p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWorkFilter(cat)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    workFilter === cat
                      ? 'bg-[#4B9347] text-white'
                      : 'text-[#A2ABA5] hover:text-[#F7F6F2]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-xl border border-[#F7F6F2]/10 bg-[#131815] overflow-hidden"
              >
                <div>
                  {project.image ? (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F6F2] p-4">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-[#19201C] p-6 border-b border-[#F7F6F2]/10">
                      <span className="font-mono text-xs text-[#5AA855]">
                        Campaign Architecture
                      </span>
                      <div className="space-y-2">
                        <p className="font-display text-xl font-semibold text-[#F7F6F2]">
                          {project.title}
                        </p>
                        <p className="text-xs text-[#A2ABA5]">
                          {project.channels.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A2ABA5]">
                      <span className="text-[#5AA855] font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#F7F6F2]">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A2ABA5]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#F7F6F2]/10 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F6F2] transition-colors hover:text-[#5AA855]"
                  >
                    <span>View Project Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F6F2]/10 pt-8">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5AA855] hover:underline"
            >
              <span>Explore Complete Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7F6F2] hover:text-[#5AA855]"
            >
              <span>Review Candidate Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY FLC */}
      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#386933] uppercase">
              Why Four Leaf Clover
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Built for Credibility, Scale, and Meaningful Reach.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY.whyFlcPillars.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-[#111512]/15 pt-6 space-y-2.5"
              >
                <span className="font-mono text-xs tabular-nums text-[#386933]">
                  {pillar.index}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#111512]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#555D57]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT CTA */}
      <ContactCTA variant="dark" />

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#F7F6F2]/15 bg-[#131815] p-6 sm:p-8 text-[#F7F6F2]">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A2ABA5] transition-colors hover:bg-[#19201C] hover:text-[#F7F6F2]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A2ABA5]">
                <span className="font-medium text-[#5AA855]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.status}</span>
              </div>

              <h3 id="project-modal-title" className="font-display text-2xl font-semibold pr-8">
                {selectedProject.title}
              </h3>

              <p className="text-xs text-[#A2ABA5]">{selectedProject.authorOrContext}</p>

              {selectedProject.image && (
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F7F6F2] p-4">
                  <ResilientImage
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt || selectedProject.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <p className="text-sm leading-relaxed text-[#F7F6F2]/90">
                {selectedProject.summary}
              </p>

              <div className="border-t border-[#F7F6F2]/10 pt-4">
                <p className="text-xs font-semibold text-[#A2ABA5] uppercase">
                  Channels &amp; Capabilities
                </p>
                <p className="mt-1.5 text-sm text-[#F7F6F2]">
                  {selectedProject.channels.join(' · ')}
                </p>
              </div>

              {selectedProject.notes && (
                <p className="rounded-lg border border-[#F7F6F2]/10 bg-[#0B0E0C] p-3.5 text-xs leading-relaxed text-[#A2ABA5]">
                  {selectedProject.notes}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4B9347] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5AA855]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-[#F7F6F2]/15 px-4 py-2.5 text-xs font-medium text-[#F7F6F2] hover:bg-[#19201C]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
