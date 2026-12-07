# 15 — Master Build Prompt for Google AI Studio

You are a senior product designer, UX architect and full-stack Next.js engineer. Build a production-quality, multi-page corporate website for **Four Leaf Clover Media Solutions LLP**, branded as **Four Leaf Clover**.

## 1. Primary instruction

Use this documentation folder as the project specification. The 47-page FLC company profile is the primary source for company services and portfolio context. Do not invent facts. Where information is missing, use clearly marked development placeholders and keep them out of production until approved.

Do not begin by producing only a homepage mock-up. Build the complete agreed website structure and reusable implementation.

## 2. Brand

- Company: Four Leaf Clover Media Solutions LLP.
- Brand: Four Leaf Clover.
- Tagline: Educate, Empower, Engage.
- Story: Rarity in Every Idea — inspired by the rare four-leaf clover as a metaphor for distinctive media ideas.
- Mission/vision: “To Educate, Empower, and Engage through meaningful and lasting communication in healthcare.”
- Contact supplied: WhatsApp +91 98204 32504; email anusha@flcmediasolutions.com.

Use supplied original logo assets. Do not redraw the logo. Exact brand tokens must be confirmed from the original logo.

## 3. Positioning

Present FLC as an integrated media and healthcare communication company, not merely a video-production studio. Show how it can connect content creation, publishing, TV, print, radio, local digital media, cinema, on-ground activations, social media, podcasts and customised engagement.

## 4. Visual direction

Create a premium, cinematic, editorial and elegant experience with selective experimental motion. Use a dark-led and light-editorial hybrid if it fits the approved design reference. Use the FLC green as an accent after sampling the logo.

Avoid:
- Generic SaaS template appearance.
- Overused gradient blobs.
- Excessive glassmorphism.
- Cluttered cards.
- Heavy motion that blocks content.
- Stock imagery presented as FLC work.

The client will provide screenshots for the team portrait layout. Do not finalise the portrait composition until those references are reviewed.

## 5. Pages

Implement the final approved sitemap. Initial proposed pages:
- Home.
- About.
- Services.
- Service detail pages.
- Work/Portfolio.
- Case Studies (only with approved material).
- Team (only after details/layout approval).
- Contact.
- Privacy policy if collecting data/tracking.

Do not create thin pages with duplicated content. Group services where appropriate.

## 6. Services to represent

Use source-supported descriptions for:
- Integrated campaigns and patient education.
- Video production and editing.
- Whiteboard animation, graphics integration and 3D animation.
- Medicolegal video content.
- Publishing.
- Local digital media.
- TV campaigns.
- Print and business-magazine content.
- Radio.
- On-ground activities.
- Cinema activations.
- Social media and geographically managed reach.
- Podcasts.
- Customised video and festive engagement.

Treat media partners, numerical claims, record claims and case-study figures as pending verification.

## 7. Technical stack

Use a standard portable codebase:
- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Reusable accessible components.
- Vercel deployment.

Use server components by default. Add client components only where interactivity is required. Keep content crawlable and render page copy in HTML.

## 8. Components

Build reusable components for:
- Header/navigation.
- Mobile navigation.
- Footer.
- Hero.
- Brand story.
- Services grid.
- Service detail layout.
- Portfolio gallery.
- Case study.
- Team portrait cards.
- Contact CTA.
- Enquiry form.
- Breadcrumbs.
- Buttons and common UI.

The client may supply 21st.dev components. Inspect their code, dependencies, accessibility and licensing before integrating. Apply FLC design tokens.

## 9. Motion and 3D

Use CSS for simple transitions. Use GSAP or 3D only when justified. Dynamically load heavy assets. Provide static fallbacks. Respect reduced-motion preferences. No autoplay sound, scroll hijacking or long blocking intro.

## 10. Contact

Provide WhatsApp click-to-chat for +91 98204 32504 using international number format and email link for anusha@flcmediasolutions.com.

If implementing an enquiry form, connect it to a real server-side email provider or approved form endpoint. Do not fake success. Keep API keys server-side. Add validation and spam protection. Do not collect patient or sensitive health information.

## 11. SEO

Implement:
- Unique titles and meta descriptions.
- Canonical URLs based on final custom domain.
- Sitemap and robots.txt.
- Open Graph metadata.
- Semantic headings.
- Descriptive alt text.
- Structured data only for true, visible facts.
- Responsive images and performance best practices.

Prepare Google Search Console verification. The domain owner must add the exact TXT record supplied by Google. Preserve existing email DNS records.

No guarantee of ranking position is permitted.

## 12. Security and privacy

- Validate and sanitise form data server-side.
- Protect secrets.
- Use HTTPS.
- Avoid unnecessary data collection.
- Publish approved privacy information if collecting data/tracking.
- Do not expose private patient/doctor data.
- Obtain permissions for identifiable people, logos, publications, videos and music.

## 13. Quality

Test:
- All routes and links.
- Mobile/tablet/desktop.
- Forms and contact links.
- Keyboard navigation and accessibility.
- Reduced motion.
- Image optimisation.
- Build/lint/type checks.
- SEO metadata and sitemap.
- Production deployment.

## 14. Content integrity

Never invent:
- Founding year.
- Office address.
- Founder/team names or titles.
- Client names.
- Awards or record status.
- Testimonials.
- Campaign outcomes.
- Current media partnerships.
- Statistics not reconfirmed.

Use explicit TODO placeholders during development and remove them from public production pages.

## 15. Build sequence

1. Inspect repository and current scaffold.
2. Confirm approved sitemap and design references.
3. Set up design tokens and typography.
4. Build shared layout/navigation/footer.
5. Build homepage.
6. Build about and services pages.
7. Build approved portfolio/case-study pages.
8. Build team page after portrait references and details are approved.
9. Build contact page and real form integration.
10. Implement SEO, performance and accessibility.
11. Run QA and fix defects.
12. Deploy preview to Vercel for client review.
13. Deploy production only after written approval.

Before making assumptions about pending information, ask the client or leave a clearly labelled placeholder.
