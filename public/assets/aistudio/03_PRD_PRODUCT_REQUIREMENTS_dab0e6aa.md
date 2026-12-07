# 03 — Product Requirements Document (PRD)

## 1. Product definition

A public-facing corporate website for Four Leaf Clover Media Solutions LLP. It is a marketing and information website, not an internal campaign-management product.

## 2. Objectives

- Communicate brand identity and integrated media expertise.
- Help visitors understand services and relevant capabilities.
- Demonstrate credible work through approved portfolio content.
- Generate qualified enquiries.
- Support organic search discovery.
- Work reliably on mobile and desktop.

## 3. User roles

| Role | Website permissions |
|---|---|
| Public visitor | Browse pages, view approved portfolio, use contact links and submit enquiry |
| FLC content owner | Supplies/approves copy, images, project details and contact information |
| Website maintainer | Updates code/content through the agreed development workflow |
| Admin/CMS editor | Not included in initial scope; requires separate approval |

No login or role-based application is required for the initial public website.

## 4. Functional requirements

### FR-01 — Global navigation
- Provide consistent navigation across all pages.
- Include a clear logo/home link.
- Provide access to core pages.
- Provide a prominent enquiry/contact action.
- Mobile navigation must be keyboard- and touch-accessible.

**Acceptance:** Every navigation item opens the correct route; no dead links; mobile menu opens, closes and exposes accessible labels.

### FR-02 — Homepage
- Introduce FLC and its brand promise.
- Present the 360-degree integrated media proposition.
- Feature selected service categories.
- Show selected approved work or campaign examples.
- Include a clear enquiry CTA.

**Acceptance:** A first-time visitor can identify what FLC does and how to contact the company without searching through the site.

### FR-03 — Company/about page
- Present company name, story, mission/vision and approach.
- Explain the four-leaf clover brand metaphor.
- Avoid invented establishment dates, founder biographies or company statistics.

### FR-04 — Services overview
- Present service categories in a structured and scannable format.
- Link to detail pages or anchored sections.
- Explain how multiple channels can work together in a campaign.

### FR-05 — Service detail pages
Potential service pages:
- Integrated Campaigns & Patient Education.
- Video Production & Animation.
- Television & Broadcast.
- Print & Publishing.
- Radio & Podcasts.
- Digital & Social Media.
- Cinema Activations.
- On-Ground Activations.
- Customised Engagement.

These labels are proposed information architecture and may be consolidated after client approval.

### FR-06 — Portfolio / work
- Display only approved project examples.
- Use genuine supplied images where rights are confirmed.
- Add project title, objective, approach, channels and outcome only where information is approved.
- Distinguish completed work from concepts/ideations.

### FR-07 — Case studies
- Support a detailed case-study template.
- Include context, challenge, strategy, execution and approved outcomes.
- Do not expose confidential client, doctor or patient information.
- Hide the page or use an approved anonymised example until approvals are received.

### FR-08 — Team
- Support portrait photographs and profile cards.
- Names, designations, ordering and portrait composition are pending.
- Follow the client's screenshot reference before finalising this section.
- Do not infer identities or titles from photographs.

### FR-09 — Contact
- Display approved public email and WhatsApp.
- Provide an enquiry form if a real submission endpoint is configured.
- Show clear validation and error/success states.
- Never show a fake success message when submission has not succeeded.

### FR-10 — WhatsApp
- Provide a click-to-chat action for `+91 98204 32504`.
- Use international format in the URL: `https://wa.me/919820432504`.
- Optionally prefill a short enquiry message.
- Confirm number ownership and public-use approval before launch.

### FR-11 — Responsive experience
- Support mobile, tablet and desktop.
- Avoid horizontal overflow.
- Ensure readable type and touch targets.
- Use responsive image sizes and layouts.

### FR-12 — SEO
- Unique title and meta description for each indexable page.
- Semantic HTML and logical headings.
- Canonical URLs.
- XML sitemap and robots.txt.
- Open Graph metadata.
- Image alt text.
- Structured data only for supported, visible facts.

### FR-13 — Performance
- Optimise images and video.
- Lazy-load below-the-fold media.
- Dynamically load heavy 3D/motion features.
- Provide static or lightweight fallbacks.
- Respect reduced-motion preferences.

## 5. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Mobile-first responsive design |
| NFR-02 | Accessible controls, labels, focus states and contrast |
| NFR-03 | Good Core Web Vitals and practical page speed |
| NFR-04 | Secure form handling and server-side validation |
| NFR-05 | No secrets or private API keys in client-side code |
| NFR-06 | Maintainable reusable components |
| NFR-07 | Search-engine crawlable text content |
| NFR-08 | Graceful degradation when motion/3D is unsupported |
| NFR-09 | No autoplay audio |
| NFR-10 | Cross-browser testing on current mainstream browsers |

## 6. Enquiry form requirements

Suggested fields (confirm before implementation):
- Name — required.
- Work email — required.
- Company/organisation — optional or required as FLC decides.
- Phone — optional.
- Service of interest — optional select.
- Message — required.
- Consent checkbox — only if required by the final privacy/legal approach.

Validation:
- Validate on client for usability and on server for security.
- Sanitize and constrain inputs.
- Add spam protection/rate limiting.
- Do not collect patient or sensitive health information.
- Do not expose submitted messages in public pages or logs.

## 7. Analytics and measurement

Analytics provider and consent requirements are TBC. Potential measures:
- Page views.
- Contact CTA clicks.
- WhatsApp clicks.
- Enquiry form starts and successful submissions.
- Service-page engagement.
- Organic search impressions, clicks and queries through Search Console.

Do not install tracking scripts until privacy/consent decisions are confirmed.

## 8. MVP release criteria

- All approved pages and content are present.
- Contact pathways work.
- No placeholder text or unapproved claims are visible.
- Responsive layout passes QA.
- SEO foundations are configured.
- Production build succeeds.
- Domain and HTTPS are configured.
- FLC signs off on the final content and design.
