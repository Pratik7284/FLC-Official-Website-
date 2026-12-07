import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BriefcaseBusiness,
  ChevronDown,
  Info,
  Layers3,
  Mail,
  Menu,
  Users,
  X,
} from 'lucide-react';
import { COMPANY } from '../../content/company';
import { SERVICES } from '../../content/services';
import LiquidGlassSpotlightNavigation, {
  SpotlightNavItem,
  SpotlightServiceLink,
} from '../ui/liquid-glass-spotlight-navigation';

const NAV_ITEMS: SpotlightNavItem[] = [
  { id: 'about', label: 'About', href: '/about', icon: Info },
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    icon: Layers3,
    hasDropdown: true,
  },
  { id: 'work', label: 'Our Work', href: '/work', icon: BriefcaseBusiness },
  { id: 'team', label: 'Our Team', href: '/team', icon: Users },
  { id: 'contact', label: 'Contact', href: '/contact', icon: Mail },
];

const SERVICE_LINKS: SpotlightServiceLink[] = SERVICES.map((service) => ({
  slug: service.slug,
  index: service.index,
  shortTitle: service.shortTitle,
  href: `/services/${service.slug}`,
}));

function resolveActiveNavId(pathname: string): string | null {
  const cleanPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, '').toLowerCase() : pathname;
  if (cleanPath === '/about' || cleanPath.startsWith('/about/')) return 'about';
  if (cleanPath === '/services' || cleanPath.startsWith('/services/')) return 'services';
  if (
    cleanPath === '/work' ||
    cleanPath.startsWith('/work/') ||
    cleanPath === '/portfolio' ||
    cleanPath.startsWith('/portfolio/') ||
    cleanPath === '/case-studies' ||
    cleanPath.startsWith('/case-studies/')
  ) {
    return 'work';
  }
  if (cleanPath === '/team' || cleanPath.startsWith('/team/')) return 'team';
  if (cleanPath === '/contact' || cleanPath.startsWith('/contact/')) return 'contact';
  return null;
}

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const activeId = useMemo(() => resolveActiveNavId(pathname), [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesExpanded(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#F7F6F2]/10 bg-[#0B0E0C]/90 backdrop-blur-md'
          : 'border-b border-[#F7F6F2]/8 bg-[#0B0E0C]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-5 sm:px-6 lg:gap-8 lg:px-8">
        {/* LEFT: Original FLC Logo */}
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="Four Leaf Clover Media Solutions LLP — Home"
        >
          <span className="inline-flex items-center rounded bg-[#F7F6F2] px-2 py-1">
            <img
              src={COMPANY.assets.logoPrimary}
              alt="Four Leaf Clover"
              className="h-7 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
        </Link>

        {/* CENTRE: Liquid Glass Spotlight Navigation (Tablet & Desktop) */}
        <div className="hidden md:flex md:items-center md:justify-center">
          <LiquidGlassSpotlightNavigation
            items={NAV_ITEMS}
            activeId={activeId}
            servicesDropdownHeading="360-Degree Media Capabilities"
            servicesLinks={SERVICE_LINKS}
            allServicesHref="/services"
            allServicesLabel="All Services"
            ariaLabel="Primary Navigation"
          />
        </div>

        {/* RIGHT: Discuss a Campaign CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#4B9347] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5AA855] sm:px-4"
          >
            Discuss a Campaign
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#F7F6F2]/15 bg-[#131815]/80 text-[#F7F6F2] transition-colors hover:bg-[#19201C] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer (< md) */}
      {mobileOpen && (
        <nav
          className="max-h-[82vh] overflow-y-auto border-t border-[#F7F6F2]/10 bg-[#0B0E0C]/98 px-4 py-5 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                pathname === '/'
                  ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                  : 'text-[#F7F6F2] hover:bg-[#131815]'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                activeId === 'about'
                  ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                  : 'text-[#F7F6F2] hover:bg-[#131815]'
              }`}
            >
              <Info className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
              <span>About</span>
            </Link>

            {/* Expandable Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesExpanded((prev) => !prev)}
                aria-expanded={mobileServicesExpanded}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                  activeId === 'services'
                    ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                    : 'text-[#F7F6F2] hover:bg-[#131815]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Layers3 className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
                  <span>Services</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#A2ABA5] transition-transform duration-150 ${
                    mobileServicesExpanded ? 'rotate-180 text-[#5AA855]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesExpanded && (
                <div className="ml-4 mt-1 space-y-1 border-l border-[#F7F6F2]/12 pl-3 py-1">
                  <Link
                    to="/services"
                    className="flex min-h-[40px] items-center rounded-md px-2.5 py-2 text-sm font-semibold text-[#5AA855] hover:bg-[#131815]"
                  >
                    All Services — 360-Degree Media Capabilities
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="flex min-h-[40px] items-center gap-2 rounded-md px-2.5 py-2 text-sm text-[#A2ABA5] hover:bg-[#131815] hover:text-[#F7F6F2]"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#5AA855]">
                        {service.index}
                      </span>
                      <span>{service.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/work"
              className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                activeId === 'work'
                  ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                  : 'text-[#F7F6F2] hover:bg-[#131815]'
              }`}
            >
              <BriefcaseBusiness className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
              <span>Our Work</span>
            </Link>

            <Link
              to="/team"
              className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                activeId === 'team'
                  ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                  : 'text-[#F7F6F2] hover:bg-[#131815]'
              }`}
            >
              <Users className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
              <span>Our Team</span>
            </Link>

            <Link
              to="/contact"
              className={`flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                activeId === 'contact'
                  ? 'bg-[#4B9347]/20 text-[#F7F6F2]'
                  : 'text-[#F7F6F2] hover:bg-[#131815]'
              }`}
            >
              <Mail className="h-4 w-4 text-[#5AA855]" aria-hidden="true" />
              <span>Contact</span>
            </Link>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#F7F6F2]/10 pt-4">
            <Link
              to="/contact"
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#4B9347] px-4 py-3 text-sm font-semibold text-white"
            >
              Discuss a Campaign
            </Link>
            <a
              href={COMPANY.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#F7F6F2]/15 px-4 py-3 text-sm font-medium text-[#F7F6F2]"
            >
              WhatsApp {COMPANY.contact.whatsappDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
