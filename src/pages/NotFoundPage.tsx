import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../lib/seo';

export default function NotFoundPage() {
  usePageSEO({
    title: 'Page Not Found | Four Leaf Clover Media Solutions LLP',
    description: 'The page you requested could not be found.',
    path: '/404',
  });

  return (
    <section className="bg-[#0B0E0C] px-4 py-28 text-center text-[#F7F6F2]">
      <div className="mx-auto max-w-lg space-y-5">
        <p className="font-mono text-xs text-[#5AA855]">404</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm leading-relaxed text-[#A2ABA5]">
          The route you requested does not exist or has moved. Return to the homepage or explore our 360-degree services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#4B9347] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5AA855]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="rounded-lg border border-[#F7F6F2]/20 px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#131815]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
