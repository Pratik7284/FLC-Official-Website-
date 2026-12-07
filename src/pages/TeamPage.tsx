import { usePageSEO } from '../lib/seo';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import Team from '../components/ui/team';
import ContactCTA from '../components/sections/ContactCTA';

export default function TeamPage() {
  usePageSEO({
    title: 'Our Team | Four Leaf Clover Media Solutions LLP',
    description:
      'Meet the people behind Four Leaf Clover Media Solutions LLP. Portrait gallery and team profiles.',
    path: '/team',
  });

  return (
    <div>
      <section className="bg-[#0B0E0C] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs items={[{ label: 'Our Team' }]} variant="dark" />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
              Our Team
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              The People Crafting Rarity in Every Idea.
            </h1>
            <p className="text-base leading-relaxed text-[#A2ABA5]">
              Discover the leadership and creative contributors driving Four Leaf Clover Media Solutions LLP across healthcare storytelling, strategy, production, and multi-channel execution.
            </p>
          </div>
        </div>
      </section>

      <Team />

      <ContactCTA variant="dark" />
    </div>
  );
}
