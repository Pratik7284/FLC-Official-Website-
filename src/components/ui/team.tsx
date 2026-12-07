import {
  TEAM_MEMBERS,
  TEAM_TESTIMONIAL,
  type TeamMember,
  type TeamTestimonialConfig,
} from '../../content/team';
import { Marquee } from './marquee';
import ResilientImage from './ResilientImage';

export interface TeamProps {
  title?: string;
  description?: string;
  members?: TeamMember[];
  testimonial?: TeamTestimonialConfig;
}

export function Team({
  title = 'Our Team',
  description = 'Meet the people behind Four Leaf Clover Media Solutions LLP. A collaborative team bringing together creativity, strategy and execution to deliver meaningful healthcare communication.',
  members = TEAM_MEMBERS,
  testimonial = TEAM_TESTIMONIAL,
}: TeamProps) {
  return (
    <section
      aria-labelledby="our-team-heading"
      className="relative overflow-hidden border-t border-[#F7F6F2]/10 bg-[#0B0E0C] py-20 text-[#F7F6F2] sm:py-24 lg:py-28"
    >
      {/* Decorative SVG Background Element */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] w-full opacity-60"
        viewBox="0 0 1440 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="flc-team-glow" cx="50%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#4B9347" stopOpacity="0.16" />
            <stop offset="60%" stopColor="#386933" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#0B0E0C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="520" fill="url(#flc-team-glow)" />
        <path
          d="M-80 120C220 40 480 210 760 130C1040 50 1240 160 1520 90"
          stroke="rgba(90, 168, 85, 0.16)"
          strokeWidth="1"
        />
        <path
          d="M-80 210C260 135 510 295 790 215C1070 135 1270 250 1520 175"
          stroke="rgba(247, 246, 242, 0.06)"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="95"
          r="92"
          stroke="rgba(90, 168, 85, 0.1)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="1260"
          cy="140"
          r="118"
          stroke="rgba(247, 246, 242, 0.05)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5AA855] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5AA855]" aria-hidden="true" />
            <span>Four Leaf Clover Media Solutions LLP</span>
          </div>
          <h2
            id="our-team-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#F7F6F2] text-balance sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A2ABA5] sm:text-lg">
            {description}
          </p>
        </div>
      </div>

      {/* Horizontal Animated Team Marquee */}
      <div className="relative z-10 mt-14 w-full sm:mt-16">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee
            pauseOnHover
            repeat={4}
            className="[--duration:34s] [--gap:1.15rem] sm:[--gap:1.5rem] lg:[--gap:1.75rem]"
          >
            {members.map((member, index) => (
              <article
                key={member.id}
                tabIndex={0}
                className="group/card relative h-[300px] w-[220px] shrink-0 overflow-hidden rounded-2xl border border-[#F7F6F2]/12 bg-[#131815] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#5AA855]/50 focus-visible:border-[#5AA855] sm:h-[370px] sm:w-[270px] lg:h-[430px] lg:w-[310px]"
              >
                <div className="h-full w-full overflow-hidden bg-[#19201C]">
                  <ResilientImage
                    src={member.image}
                    alt={member.alt}
                    loading="eager"
                    className="h-full w-full object-cover object-top grayscale transition-all duration-500 ease-out group-hover/card:scale-[1.03] group-hover/card:grayscale-0 group-focus-within/card:scale-[1.03] group-focus-within/card:grayscale-0 group-focus/card:grayscale-0"
                    containerClassName="h-full w-full"
                  />
                </div>

                {/* Bottom Gradient Scrim & Member Overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0E0C] via-[#0B0E0C]/80 to-transparent px-4 pb-4 pt-16 sm:px-5 sm:pb-5 sm:pt-20">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="font-mono text-[11px] tabular-nums text-[#5AA855]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-5 bg-[#5AA855]/60" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#F7F6F2] sm:text-xl">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#A2ABA5] sm:text-sm">
                    {member.designation}
                  </p>
                </div>
              </article>
            ))}
          </Marquee>

          {/* Left and Right Edge Gradient Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0B0E0C] via-[#0B0E0C]/85 to-transparent sm:w-24 lg:w-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0B0E0C] via-[#0B0E0C]/85 to-transparent sm:w-24 lg:w-40"
          />
        </div>
      </div>

      {/* Configurable Testimonial Area Beneath the Marquee */}
      <div className="relative z-10 mx-auto mt-16 max-w-3xl px-4 text-center sm:mt-20 sm:px-6 lg:px-8">
        <div className="mx-auto rounded-2xl border border-[#F7F6F2]/10 bg-[#131815]/75 px-6 py-9 sm:px-10 sm:py-11">
          {testimonial.isPlaceholder && (
            <p className="mb-4 text-[11px] font-semibold tracking-wider text-[#5AA855] uppercase">
              Partner Testimonial — Configurable Slot
            </p>
          )}

          <blockquote className="font-display text-xl font-medium leading-relaxed text-[#F7F6F2] text-balance sm:text-2xl lg:text-[1.7rem]">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          <div className="mt-7 flex flex-col items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#5AA855]/40 bg-[#19201C]">
              {testimonial.avatarSrc ? (
                <ResilientImage
                  src={testimonial.avatarSrc}
                  alt={testimonial.avatarAlt}
                  className="h-full w-full object-cover object-top"
                  containerClassName="h-full w-full"
                />
              ) : (
                <svg
                  viewBox="0 0 40 40"
                  className="h-6 w-6"
                  aria-label={testimonial.avatarAlt}
                >
                  <g transform="translate(20,20)">
                    <path d="M 1.5 -1 L 13 -2 C 13 -8 8 -13 2 -13 Z" fill="#5AA855" />
                    <path d="M 1 1.5 L 12.5 2 C 12.5 9 7 13 2 13 Z" fill="#386933" />
                    <path d="M -1.5 1 L -13 2 C -13 8 -8 13 -2 13 Z" fill="#5AA855" />
                    <path d="M -1 -1.5 L -12.5 -2 C -12.5 -9 -7 -13 -2 -13 Z" fill="#386933" />
                    <circle cx="0" cy="0" r="1.5" fill="#F7F6F2" />
                  </g>
                </svg>
              )}
            </div>

            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#F7F6F2]">
                {testimonial.authorName}
              </p>
              <p className="text-xs text-[#A2ABA5]">
                {testimonial.authorRole}
                {testimonial.organization ? ` · ${testimonial.organization}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Team;
