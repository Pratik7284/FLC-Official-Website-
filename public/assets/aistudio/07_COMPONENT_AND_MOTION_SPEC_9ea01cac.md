# 07 — Component and Motion Specification

## 1. Component principles

- Build a consistent design system before creating page-specific variations.
- Use semantic HTML.
- Use accessible components with keyboard support.
- Keep content separate from presentation where practical.
- Audit third-party component code and dependencies.
- Do not install multiple libraries that solve the same problem.

## 2. Core components

- SiteHeader
- DesktopNavigation
- MobileNavigation
- SiteFooter
- Button / LinkButton
- Container
- SectionHeading
- HeroSection
- ServiceCard
- ServiceGrid
- ProjectCard
- ProjectGallery
- TeamPortraitCard
- EnquiryForm
- ContactCTA
- Breadcrumbs
- VideoEmbed
- LogoMark / LogoLockup

## 3. 21st.dev component integration

The client intends to supply selected 21st.dev components.
Before integrating each component:
1. Inspect source code and package dependencies.
2. Check licensing and attribution requirements.
3. Check accessibility and responsive behaviour.
4. Remove unnecessary dependencies.
5. Replace default colours, radius, typography and shadows with FLC design tokens.
6. Verify mobile layout and keyboard interaction.
7. Avoid importing a large component bundle for one small interaction.

## 4. Motion system

### Suitable motion
- Subtle hero entrance.
- Section reveal with short duration.
- Hover/focus feedback.
- Image transitions.
- Carefully controlled timeline or layered storytelling.
- A small clover-inspired graphic animation if it improves the brand experience.

### Avoid
- Scroll hijacking.
- Long intro animations that delay access to content.
- Constant movement behind text.
- Autoplay audio.
- Excessive parallax.
- Motion that causes layout shift.
- Animation-only navigation cues.

## 5. 3D and WebGL

A 3D clover/brand motif may be explored as a hero enhancement, but it is not a requirement until the visual direction is approved.

If used:
- Dynamically import the 3D scene.
- Keep the first render lightweight.
- Use compressed assets and low draw-call complexity.
- Pause or reduce animation when not visible.
- Provide a static image/CSS fallback.
- Disable or simplify motion for `prefers-reduced-motion`.
- Ensure mobile devices remain usable and performant.

## 6. Performance budgets

Set measurable targets during implementation. Suggested guardrails:
- Avoid oversized hero videos.
- Use AVIF/WebP where appropriate.
- Use responsive image sources.
- Lazy-load offscreen images and embeds.
- Preload only genuinely critical assets.
- Keep third-party scripts minimal.
- Test Core Web Vitals using real deployment data.

Do not promise a specific score before testing on the final deployment.

## 7. Interaction requirements

- All clickable controls must have visible hover and focus states.
- Use real links for navigation.
- Buttons should trigger actual actions.
- Forms must show loading, success and failure states.
- Interactive carousels, if used, must support keyboard and touch controls.
- Ensure text remains readable if animation fails.
