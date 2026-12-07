import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../content/projects';
import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ResilientImage from '../components/ui/ResilientImage';
import ContactCTA from '../components/sections/ContactCTA';

export default function WorkPage() {
  const [category, setCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  usePageSEO({
    title: 'Our Work & Portfolio | Four Leaf Clover Media Solutions LLP',
    description:
      'Explore FLC Media Solutions portfolio spanning healthcare & clinician publishing titles and integrated campaign formats.',
    path: '/work',
  });

  const categories = ['All', 'Publishing', 'Doctor Engagement', 'On-Ground & Awareness'];
  const items = PORTFOLIO_PROJECTS.filter((p) =>
    category === 'All' ? true : p.category === category,
  );

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs items={[{ label: 'Our Work' }]} variant="dark" />
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
                Selected Work &amp; Formats
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                Publishing Artifacts &amp; Campaign Formats.
              </h1>
              <p className="text-base leading-relaxed text-[#A2ABA5]">
                Featuring FLC-branded books supplied from our publishing portfolio alongside candidate integrated campaign architectures from our company profile.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#131815] p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    category === cat
                      ? 'bg-[#4B9347] text-white'
                      : 'text-[#A2ABA5] hover:text-[#F7F6F2]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F6F2] text-[#111512]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#111512]/10 bg-white"
              >
                <div>
                  {project.image ? (
                    <div className="aspect-[4/3] w-full bg-[#ECEAE3] p-5">
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between bg-[#131815] p-6 text-[#F7F6F2]">
                      <span className="font-mono text-xs text-[#5AA855]">
                        Campaign Architecture
                      </span>
                      <div className="space-y-2">
                        <h2 className="font-display text-xl font-semibold">{project.title}</h2>
                        <p className="text-xs text-[#A2ABA5]">
                          {project.channels.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#555D57]">
                      <span className="font-semibold text-[#386933]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status}</span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#111512]">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#555D57]">{project.authorOrContext}</p>
                    <p className="pt-1 text-sm leading-relaxed text-[#555D57]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#111512]/8 px-6 py-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#386933] hover:underline"
                  >
                    <span>Inspect Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-[#111512]/12 bg-white p-7 sm:flex sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[#111512]">
                Detailed Campaign Frameworks
              </h2>
              <p className="text-sm text-[#555D57]">
                Review our structured case-study formats detailing objectives, strategy, execution, and channel orchestration.
              </p>
            </div>
            <Link
              to="/case-studies"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#111512] px-5 py-2.5 text-xs font-semibold text-[#F7F6F2] hover:bg-[#386933] sm:mt-0"
            >
              <span>View Case Studies</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ContactCTA variant="dark" />

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#F7F6F2]/15 bg-[#131815] p-6 sm:p-8 text-[#F7F6F2]">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-2 text-[#A2ABA5] hover:bg-[#19201C] hover:text-[#F7F6F2]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#5AA855]">
                {activeProject.category} · {activeProject.status}
              </p>
              <h3 className="font-display text-2xl font-semibold pr-8">{activeProject.title}</h3>
              <p className="text-xs text-[#A2ABA5]">{activeProject.authorOrContext}</p>
              {activeProject.image && (
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#F7F6F2] p-4">
                  <ResilientImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt || activeProject.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <p className="text-sm leading-relaxed text-[#F7F6F2]/90">{activeProject.summary}</p>
              <p className="text-xs text-[#A2ABA5]">
                Channels: {activeProject.channels.join(' · ')}
              </p>
              {activeProject.notes && (
                <p className="rounded-lg border border-[#F7F6F2]/10 bg-[#0B0E0C] p-3 text-xs text-[#A2ABA5]">
                  {activeProject.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
