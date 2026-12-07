"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

export interface HalftoneWordmarkFooterProps {
  wordmark?: string;
  label?: string;
  meta?: string;
  background?: string;
  ink?: string;
  warm?: string;
  preset?: 'night' | 'day';
  dotGap?: number;
  radius?: number;
  crop?: number;
  grain?: number;
  interactive?: boolean;
  backToTop?: boolean;
  columns?: FooterColumn[];
  logoSrc?: string;
  logoAlt?: string;
  taglineNote?: string;
  legalLinks?: FooterLinkItem[];
  copyrightName?: string;
}

interface HalftoneDot {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  heat: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

function parseHexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(expanded, 16);
  if (Number.isNaN(num)) return [233, 228, 218];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function createGrainDataUrl(): string {
  if (typeof document === 'undefined') return '';
  const tile = document.createElement('canvas');
  tile.width = 128;
  tile.height = 128;
  const ctx = tile.getContext('2d');
  if (!ctx) return '';
  const imgData = ctx.createImageData(128, 128);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 28;
  }
  ctx.putImageData(imgData, 0, 0);
  return tile.toDataURL('image/png');
}

const DEFAULT_FLC_COLUMNS: FooterColumn[] = [
  {
    heading: 'EXPLORE',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Services', href: '/services' },
      { label: 'Our Work', href: '/portfolio' },
    ],
  },
  {
    heading: 'OUR SERVICES',
    links: [
      { label: 'Video Production', href: '/services/video-production' },
      { label: 'Television', href: '/services/television' },
      { label: 'Radio', href: '/services/radio' },
      { label: 'Print Media', href: '/services/print-media' },
      { label: 'Digital Media', href: '/services/digital-media' },
      { label: 'On-ground Activations', href: '/services/on-ground-activations' },
    ],
  },
  {
    heading: 'CONNECT',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'WhatsApp', href: 'https://wa.me/919820432504', external: true },
      { label: 'Email', href: 'mailto:anusha@flcmediasolutions.com', external: true },
    ],
  },
];

export function HalftoneWordmarkFooter({
  wordmark = 'four leaf clover',
  label = 'FOUR LEAF CLOVER MEDIA SOLUTIONS LLP',
  meta = 'Educate, Empower, Engage',
  background = '#0c0c0b',
  ink = '#e9e4da',
  warm = '#5AA855',
  preset = 'night',
  dotGap = 6,
  radius = 80,
  crop = 0.2,
  grain = 0.35,
  interactive = true,
  backToTop = true,
  columns = DEFAULT_FLC_COLUMNS,
  logoSrc = '/assets/aistudio/IMG-20250808-WA0010_5a9169d8.jpg',
  logoAlt = 'Four Leaf Clover Media Solutions LLP',
  taglineNote = 'To Educate, Empower, and Engage through meaningful and lasting communication in healthcare.',
  legalLinks = [
    { label: 'Our Team', href: '/team' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
  ],
  copyrightName = 'Four Leaf Clover Media Solutions LLP',
}: HalftoneWordmarkFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [grainUrl, setGrainUrl] = useState<string>('');

  const inkRgb = useMemo(() => parseHexToRgb(ink), [ink]);
  const warmRgb = useMemo(() => parseHexToRgb(warm), [warm]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (grain > 0) {
      setGrainUrl(createGrainDataUrl());
    } else {
      setGrainUrl('');
    }
  }, [grain]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const footerEl = footerRef.current;
    const wrapEl = canvasWrapRef.current;
    const canvas = canvasRef.current;
    if (!footerEl || !wrapEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let inView = true;
    let dots: HalftoneDot[] = [];
    let shockwaves: Shockwave[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const buildDots = async () => {
      if (disposed) return;

      if (document.fonts && document.fonts.ready) {
        try {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 400)),
          ]);
        } catch {
          // Proceed with available font
        }
      }
      if (disposed) return;

      const rect = wrapEl.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      const responsiveRatio = width < 640 ? 0.24 : 0.16;
      height = Math.max(96, Math.round(width * responsiveRatio));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen raster canvas for sampling halftone dots from the wordmark
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const fontFamily = '"Fraunces", Georgia, serif';
      let fontSize = Math.floor(width * 0.16);
      offCtx.font = `600 ${fontSize}px ${fontFamily}`;
      const measured = offCtx.measureText(wordmark).width;
      const targetWidth = width * 0.96;
      if (measured > 0) {
        fontSize = Math.floor((fontSize * targetWidth) / measured);
      }

      // Position baseline so the bottom `crop` fraction is clipped by the lower canvas edge
      const clampedCrop = Math.max(0, Math.min(0.45, crop));
      const verticalOffset = height + fontSize * clampedCrop * 0.65;

      offCtx.clearRect(0, 0, width, height);
      offCtx.fillStyle = '#ffffff';
      offCtx.font = `600 ${fontSize}px ${fontFamily}`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'alphabetic';
      offCtx.fillText(wordmark, width / 2, verticalOffset);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const effectiveGap = width < 520 ? Math.max(5, Math.min(dotGap, 6)) : Math.max(4, dotGap);
      const nextDots: HalftoneDot[] = [];

      for (let y = Math.floor(effectiveGap / 2); y < height; y += effectiveGap) {
        for (let x = Math.floor(effectiveGap / 2); x < width; x += effectiveGap) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 36) {
            const norm = alpha / 255;
            const baseRadius = Math.max(0.95, effectiveGap * 0.37 * (0.45 + 0.55 * norm));
            nextDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              baseRadius,
              heat: 0,
            });
          }
        }
      }

      dots = nextDots;
      drawFrame();
      if (!reducedMotion && interactive && shockwaves.length > 0) {
        wakeLoop();
      }
    };

    const drawFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const [ir, ig, ib] = inkRgb;
      const [wr, wg, wb] = warmRgb;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const h = d.heat;
        if (h > 0.01) {
          const r = Math.round(ir + (wr - ir) * h);
          const g = Math.round(ig + (wg - ig) * h);
          const b = Math.round(ib + (wb - ib) * h);
          ctx.fillStyle = `rgb(${r},${g},${b})`;
        } else {
          ctx.fillStyle = `rgba(${ir},${ig},${ib},${preset === 'night' ? 0.92 : 0.9})`;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.baseRadius * (1 + h * 0.28), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      rafId = 0;
      if (disposed || !inView) return;

      const rSq = radius * radius;
      const stiffness = 0.14;
      const damping = 0.78;
      let moving = false;

      // Advance active click shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        const sw = shockwaves[s];
        sw.radius += 11;
        sw.strength *= 0.93;
        if (sw.radius > sw.maxRadius || sw.strength < 0.04) {
          shockwaves.splice(s, 1);
        }
      }
      if (shockwaves.length > 0) {
        moving = true;
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetX = d.ox;
        let targetY = d.oy;
        let targetHeat = 0;

        if (interactive && pointer.active && !reducedMotion) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < rSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / radius;
            const push = falloff * falloff * 24;
            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;
            targetHeat = Math.min(1, falloff * 1.15);
          }
        }

        // Shockwave radial impulse
        for (let s = 0; s < shockwaves.length; s++) {
          const sw = shockwaves[s];
          const sdx = d.ox - sw.x;
          const sdy = d.oy - sw.y;
          const sDist = Math.sqrt(sdx * sdx + sdy * sdy);
          const band = Math.abs(sDist - sw.radius);
          if (band < 36 && sDist > 0.001) {
            const wavePower = (1 - band / 36) * sw.strength;
            d.vx += (sdx / sDist) * wavePower * 6.5;
            d.vy += (sdy / sDist) * wavePower * 6.5;
            targetHeat = Math.max(targetHeat, Math.min(1, wavePower * 1.25));
          }
        }

        // Spring toward target position
        d.vx = (d.vx + (targetX - d.x) * stiffness) * damping;
        d.vy = (d.vy + (targetY - d.y) * stiffness) * damping;
        d.x += d.vx;
        d.y += d.vy;
        d.heat += (targetHeat - d.heat) * 0.2;

        if (
          Math.abs(targetX - d.x) > 0.05 ||
          Math.abs(targetY - d.y) > 0.05 ||
          Math.abs(d.vx) > 0.02 ||
          Math.abs(d.vy) > 0.02 ||
          Math.abs(targetHeat - d.heat) > 0.02
        ) {
          moving = true;
        } else {
          // Snap cleanly to equilibrium so idle dots cost zero CPU
          d.x = targetX;
          d.y = targetY;
          d.vx = 0;
          d.vy = 0;
          d.heat = targetHeat;
        }
      }

      drawFrame();

      if (moving && !reducedMotion && inView) {
        rafId = requestAnimationFrame(step);
      }
    };

    const wakeLoop = () => {
      if (disposed || reducedMotion || !inView) return;
      if (rafId === 0) {
        rafId = requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (Math.abs(nx - pointer.x) < 0.25 && Math.abs(ny - pointer.y) < 0.25) {
        return;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      wakeLoop();
    };

    const handlePointerLeave = () => {
      if (!pointer.active) return;
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      wakeLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!interactive || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 4,
        maxRadius: Math.max(width * 0.45, radius * 3.2),
        strength: 1,
      });
      wakeLoop();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        inView = visible;
        if (!visible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (visible && (pointer.active || shockwaves.length > 0)) {
          wakeLoop();
        }
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(footerEl);

    let lastObservedWidth = Math.floor(wrapEl.getBoundingClientRect().width);
    let resizeRafId = 0;
    const resizeObserver = new ResizeObserver((entries) => {
      const w = Math.floor(entries[0]?.contentRect.width || 0);
      if (w > 0 && w !== lastObservedWidth) {
        lastObservedWidth = w;
        if (resizeRafId !== 0) {
          cancelAnimationFrame(resizeRafId);
        }
        resizeRafId = requestAnimationFrame(() => {
          resizeRafId = 0;
          if (!disposed) {
            void buildDots();
          }
        });
      }
    });
    resizeObserver.observe(wrapEl);

    if (interactive) {
      canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
      canvas.addEventListener('pointerleave', handlePointerLeave);
      canvas.addEventListener('pointerdown', handlePointerDown);
    }

    void buildDots();

    return () => {
      disposed = true;
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
      }
      if (resizeRafId !== 0) {
        cancelAnimationFrame(resizeRafId);
      }
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      if (interactive) {
        canvas.removeEventListener('pointermove', handlePointerMove);
        canvas.removeEventListener('pointerleave', handlePointerLeave);
        canvas.removeEventListener('pointerdown', handlePointerDown);
      }
    };
  }, [wordmark, dotGap, radius, crop, interactive, preset, inkRgb, warmRgb, reducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      ref={footerRef}
      style={{ backgroundColor: background, color: ink }}
      className="relative w-full shrink-0 overflow-hidden border-t border-white/10"
    >
      {/* Subtle print grain texture overlay */}
      {grain > 0 && grainUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `url(${grainUrl})`,
            backgroundRepeat: 'repeat',
            opacity: Math.min(0.45, Math.max(0.05, grain * 0.45)),
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 lg:pt-20">
        {/* Top Section: Brand + Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column (Full width on mobile/tablet top, 4 cols on desktop) */}
          <div className="space-y-5 md:col-span-2 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-4">
              {logoSrc && (
                <Link
                  to="/"
                  className="inline-flex items-center rounded bg-[#F7F6F2] px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <img
                    src={logoSrc}
                    alt={logoAlt}
                    className="h-8 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </Link>
              )}
            </div>

            <div className="space-y-2">
              <p
                style={{ color: warm }}
                className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase"
              >
                {label}
              </p>
              <p className="font-display text-lg font-medium" style={{ color: ink }}>
                {meta}
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#A2ABA5]">
                {taglineNote}
              </p>
            </div>
          </div>

          {/* Mobile 2-column nav wrapper / Tablet 2-col / Desktop 8-col across 3 nav groups */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:col-span-2 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A2ABA5] uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex min-h-[32px] items-center text-sm transition-colors duration-150 hover:text-[#5AA855]"
                          style={{ color: ink }}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.href}
                          className="inline-flex min-h-[32px] items-center text-sm transition-colors duration-150 hover:text-[#5AA855]"
                          style={{ color: ink }}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Utility / Legal / Back to Top Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A2ABA5] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              © {currentYear} {copyrightName}. All rights reserved.
            </span>
            {legalLinks.map((link) => (
              <span key={link.href} className="inline-flex items-center gap-4">
                <span aria-hidden="true">·</span>
                <Link to={link.href} className="transition-colors hover:text-[#5AA855]">
                  {link.label}
                </Link>
              </span>
            ))}
          </div>

          {backToTop && (
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-white/15 px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-[#5AA855] hover:text-[#5AA855]"
              style={{ color: ink }}
            >
              <span>Back to Top</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Oversized Interactive Halftone Wordmark Canvas (cropped at bottom) */}
      <div
        ref={canvasWrapRef}
        className="relative z-10 mt-2 w-full shrink-0 overflow-hidden select-none"
      >
        <span className="sr-only">{wordmark}</span>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`block w-full ${interactive && !reducedMotion ? 'cursor-crosshair' : 'cursor-default'}`}
        />
      </div>
    </footer>
  );
}

export default HalftoneWordmarkFooter;
