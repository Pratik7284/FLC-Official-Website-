"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, type LucideIcon } from 'lucide-react';

export interface SpotlightNavItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  hasDropdown?: boolean;
}

export interface SpotlightServiceLink {
  slug: string;
  index: string;
  shortTitle: string;
  href: string;
}

export interface LiquidGlassSpotlightNavigationProps {
  items: SpotlightNavItem[];
  activeId: string | null;
  servicesDropdownHeading?: string;
  servicesLinks?: SpotlightServiceLink[];
  allServicesHref?: string;
  allServicesLabel?: string;
  className?: string;
  ariaLabel?: string;
}

interface IndicatorGeometry {
  left: number;
  width: number;
  visible: boolean;
}

const SPOTLIGHT_NAV_CSS = `
.flc-glass-nav {
  position: relative;
  border-radius: 12px;
  background: rgba(19, 24, 21, 0.8);
  border: 1px solid rgba(247, 246, 242, 0.14);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px) saturate(1.45);
  -webkit-backdrop-filter: blur(10px) saturate(1.45);
}

.flc-glass-dropdown {
  background: rgba(16, 21, 18, 0.92);
  border: 1px solid rgba(247, 246, 242, 0.14);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px) saturate(1.45);
  -webkit-backdrop-filter: blur(12px) saturate(1.45);
}

.flc-glass-spotlight {
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
}

.flc-glass-spotlight-beam {
  position: absolute;
  inset: 0;
  opacity: var(--spot-opacity, 0);
  background: radial-gradient(
    140px circle at var(--spot-x, 50%) var(--spot-y, 50%),
    rgba(90, 168, 85, 0.18),
    rgba(75, 147, 71, 0.06) 45%,
    transparent 74%
  );
  transition: opacity 180ms ease;
}

.flc-glass-marker {
  pointer-events: none;
  position: absolute;
  top: 4px;
  bottom: 4px;
  border-radius: 8px;
  background: rgba(75, 147, 71, 0.18);
  border: 1px solid rgba(90, 168, 85, 0.36);
  box-shadow: inset 0 -2px 0 #5AA855;
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1),
    width 240ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 160ms ease;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .flc-glass-spotlight-beam,
  .flc-glass-marker {
    transition: none !important;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .flc-glass-nav,
  .flc-glass-dropdown {
    background: #131815;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

@media (forced-colors: active) {
  .flc-glass-nav,
  .flc-glass-dropdown {
    border: 1px solid ButtonText;
    background: Canvas;
  }
  .flc-glass-marker {
    border: 1px solid Highlight;
  }
}
`;

export function LiquidGlassSpotlightNavigation({
  items,
  activeId,
  servicesDropdownHeading = '360-Degree Media Capabilities',
  servicesLinks = [],
  allServicesHref = '/services',
  allServicesLabel = 'All Services',
  className = '',
  ariaLabel = 'Primary Navigation',
}: LiquidGlassSpotlightNavigationProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const spotlightRafRef = useRef<number>(0);
  const latestPointerRef = useRef<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const [servicesOpen, setServicesOpen] = useState(false);
  const [marker, setMarker] = useState<IndicatorGeometry>({
    left: 0,
    width: 0,
    visible: false,
  });

  const updateMarker = useCallback(() => {
    const container = navRef.current;
    if (!container || !activeId) {
      setMarker((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const targetEl = itemRefs.current[activeId];
    if (!targetEl) {
      setMarker((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const navRect = container.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    const nextLeft = targetRect.left - navRect.left - container.clientLeft;
    const nextWidth = targetRect.width;
    setMarker((prev) => {
      if (
        prev.visible &&
        Math.abs(prev.left - nextLeft) < 0.5 &&
        Math.abs(prev.width - nextWidth) < 0.5
      ) {
        return prev;
      }
      return { left: nextLeft, width: nextWidth, visible: true };
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updateMarker();
  }, [updateMarker, items]);

  useEffect(() => {
    const container = navRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!cancelled) updateMarker();
      });
    });
    ro.observe(container);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateMarker();
      });
    }

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [updateMarker]);

  useEffect(() => {
    setServicesOpen(false);
  }, [activeId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && servicesOpen) {
        setServicesOpen(false);
        const servicesBtn = itemRefs.current['services'];
        if (servicesBtn && typeof servicesBtn.focus === 'function') {
          servicesBtn.focus();
        }
      }
    };
    const onPointerDownOutside = (e: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDownOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDownOutside);
      if (hoverCloseTimerRef.current !== null) {
        window.clearTimeout(hoverCloseTimerRef.current);
      }
      if (spotlightRafRef.current) {
        cancelAnimationFrame(spotlightRafRef.current);
      }
    };
  }, [servicesOpen]);

  const flushSpotlight = useCallback(() => {
    spotlightRafRef.current = 0;
    const beam = beamRef.current;
    if (!beam) return;
    const { x, y, visible } = latestPointerRef.current;
    beam.style.setProperty('--spot-x', `${x}px`);
    beam.style.setProperty('--spot-y', `${y}px`);
    beam.style.setProperty('--spot-opacity', visible ? '1' : '0');
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const container = navRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    latestPointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    };
    if (!spotlightRafRef.current) {
      spotlightRafRef.current = requestAnimationFrame(flushSpotlight);
    }
  };

  const handlePointerLeave = () => {
    latestPointerRef.current = { ...latestPointerRef.current, visible: false };
    if (!spotlightRafRef.current) {
      spotlightRafRef.current = requestAnimationFrame(flushSpotlight);
    }
  };

  const openServicesWithIntent = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const closeServicesWithDelay = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
    }
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      hoverCloseTimerRef.current = null;
    }, 150);
  };

  return (
    <div className={`relative ${className}`}>
      <style>{SPOTLIGHT_NAV_CSS}</style>

      <nav
        ref={navRef}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="flc-glass-nav relative flex items-center gap-0.5 p-1 lg:gap-1"
      >
        {/* Clipped decorative spotlight + liquid marker layer */}
        <div className="flc-glass-spotlight" aria-hidden="true">
          <div ref={beamRef} className="flc-glass-spotlight-beam" />
          <div
            className="flc-glass-marker"
            style={{
              width: `${marker.width}px`,
              transform: `translate3d(${marker.left}px, 0, 0)`,
              opacity: marker.visible ? 1 : 0,
            }}
          />
        </div>

        {/* Navigation Items */}
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          if (item.hasDropdown) {
            return (
              <div
                key={item.id}
                ref={dropdownWrapperRef}
                className="relative z-10"
                onMouseEnter={openServicesWithIntent}
                onMouseLeave={closeServicesWithDelay}
              >
                <button
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setServicesOpen(true);
                      requestAnimationFrame(() => {
                        const firstItem = dropdownWrapperRef.current?.querySelector<HTMLElement>(
                          '[role="menuitem"]',
                        );
                        firstItem?.focus();
                      });
                    }
                  }}
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors lg:px-3.5 lg:text-sm focus-visible:outline-2 focus-visible:outline-[#5AA855] ${
                    isActive || servicesOpen
                      ? 'text-[#F7F6F2]'
                      : 'text-[#C8CEC9] hover:text-[#F7F6F2]'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 stroke-[1.75] transition-colors ${
                      isActive ? 'text-[#5AA855]' : 'text-[#A2ABA5]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-[#A2ABA5] transition-transform duration-150 ${
                      servicesOpen ? 'rotate-180 text-[#5AA855]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Unclipped Dark Glass Dropdown Panel */}
                {servicesOpen && (
                  <div
                    role="menu"
                    aria-label={servicesDropdownHeading}
                    onKeyDown={(e) => {
                      const menuItems = Array.from(
                        e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
                      );
                      if (menuItems.length === 0) return;
                      const currentIdx = menuItems.indexOf(document.activeElement as HTMLElement);
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        menuItems[(currentIdx + 1) % menuItems.length]?.focus();
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        menuItems[(currentIdx - 1 + menuItems.length) % menuItems.length]?.focus();
                      } else if (e.key === 'Home') {
                        e.preventDefault();
                        menuItems[0]?.focus();
                      } else if (e.key === 'End') {
                        e.preventDefault();
                        menuItems[menuItems.length - 1]?.focus();
                      }
                    }}
                    className="flc-glass-dropdown absolute left-1/2 top-full z-50 mt-3 w-[520px] -translate-x-1/2 rounded-xl p-4"
                  >
                    <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="text-xs font-medium text-[#A2ABA5]">
                        {servicesDropdownHeading}
                      </span>
                      <Link
                        to={allServicesHref}
                        role="menuitem"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-semibold text-[#5AA855] transition-colors hover:text-[#F7F6F2] hover:underline focus-visible:outline-2 focus-visible:outline-[#5AA855]"
                      >
                        {allServicesLabel}
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {servicesLinks.map((service) => (
                        <Link
                          key={service.slug}
                          to={service.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="group rounded-lg px-3 py-2 transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-[#5AA855]"
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-[11px] tabular-nums text-[#5AA855]">
                              {service.index}
                            </span>
                            <span className="text-sm font-medium text-[#F7F6F2] transition-colors group-hover:text-[#5AA855]">
                              {service.shortTitle}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              to={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors lg:px-3.5 lg:text-sm focus-visible:outline-2 focus-visible:outline-[#5AA855] ${
                isActive ? 'text-[#F7F6F2]' : 'text-[#C8CEC9] hover:text-[#F7F6F2]'
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 stroke-[1.75] transition-colors ${
                  isActive ? 'text-[#5AA855]' : 'text-[#A2ABA5]'
                }`}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default LiquidGlassSpotlightNavigation;
