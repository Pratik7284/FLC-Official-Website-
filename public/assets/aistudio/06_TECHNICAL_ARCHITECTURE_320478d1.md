# 06 — Technical Architecture

## 1. Architecture overview

Recommended architecture for a maintainable marketing website:

**Browser → Next.js application → Static/server-rendered pages → Optional server-side enquiry endpoint → Email delivery provider**

The public website should not require a database unless the client later approves a CMS, dynamic portfolio or lead-management requirement.

## 2. Proposed technology stack

| Layer | Recommendation | Notes |
|---|---|---|
| Framework | Next.js App Router | Confirm exact version supported by the build environment |
| UI | React + TypeScript | Strict typing |
| Styling | Tailwind CSS | Use design tokens and reusable utilities |
| Components | Accessible custom components + approved 21st.dev components | Audit dependencies before use |
| Animation | CSS transitions; GSAP only where justified | Lazy-load complex motion |
| 3D | Three.js / React Three Fiber only if justified | Must have lightweight fallback |
| Hosting | Vercel | Client's preferred hosting |
| Forms | Server route/action or trusted form endpoint | Real delivery required |
| Email | Approved transactional email provider | Provider and credentials TBC |
| CMS | Not in MVP | Revisit only if content editing workflow is requested |
| Analytics | TBC | Privacy and consent review required |

Google AI Studio is the user's chosen build environment. The final project must remain a standard, portable codebase and must not depend on an undocumented AI Studio runtime.

## 3. High-level component architecture

```text
src/
  app/
    layout.tsx
    page.tsx
    about/page.tsx
    services/page.tsx
    services/[slug]/page.tsx
    work/page.tsx
    case-studies/page.tsx
    team/page.tsx
    contact/page.tsx
    privacy-policy/page.tsx
    api/
      contact/route.ts
    sitemap.ts
    robots.ts
  components/
    layout/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
    sections/
      HeroSection.tsx
      BrandStorySection.tsx
      ServicesOverview.tsx
      FeaturedWork.tsx
      ContactCTA.tsx
    cards/
      ServiceCard.tsx
      ProjectCard.tsx
      TeamPortraitCard.tsx
    forms/
      EnquiryForm.tsx
    ui/
      Button.tsx
      Container.tsx
      SectionHeading.tsx
  content/
    company.ts
    services.ts
    projects.ts
    team.ts
  lib/
    validation.ts
    email.ts
    seo.ts
  public/
    images/
    logo/
    video/
```

This is a proposed structure; adapt to the actual scaffold and avoid unnecessary abstraction.

## 4. Rendering strategy

- Prefer static generation for company, service and portfolio content.
- Use server components by default.
- Use client components only for interactive UI, animations and form behaviour.
- Keep page text in crawlable HTML.
- Avoid making the whole page client-rendered without a reason.
- Use Next.js image optimisation for raster assets where supported.
- Use local fonts or approved font providers with performance in mind.

## 5. Content model

### Company
```ts
type CompanyProfile = {
  legalName: string;
  brandName: string;
  tagline: string;
  storyTitle: string;
  storyBody: string;
  missionVision: string;
  email?: string;
  whatsapp?: string;
  address?: string;
};
```

### Service
```ts
type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  formats?: string[];
  image?: string;
  published: boolean;
};
```

### Project
```ts
type Project = {
  slug: string;
  title: string;
  clientName?: string;
  anonymised?: boolean;
  sector?: string;
  objective?: string;
  approach?: string;
  channels: string[];
  outcomes?: string[];
  media: string[];
  permissionsApproved: boolean;
  published: boolean;
};
```

### Team member
```ts
type TeamMember = {
  name: string;
  designation: string;
  portrait: string;
  biography?: string;
  displayOrder: number;
  publicationApproved: boolean;
};
```

Do not add real team records until names, titles, image order and permissions are confirmed.

## 6. Enquiry endpoint

If implementing an internal Next.js endpoint:
- `POST /api/contact`.
- Validate request body server-side.
- Enforce field length limits.
- Sanitise and encode output.
- Apply rate limiting and spam protection.
- Use environment variables for provider keys.
- Send email through an approved provider.
- Return a clear status.
- Do not log full message bodies or sensitive information unnecessarily.

Suggested environment variables (names are examples; actual provider TBC):
```env
CONTACT_TO_EMAIL=
EMAIL_PROVIDER_API_KEY=
CONTACT_FROM_EMAIL=
```

Never commit `.env` files or expose secret values in browser bundles.

## 7. Data and database

No database is required for a static corporate website. Add a database only if FLC approves requirements such as:
- CMS/editor accounts.
- Portfolio publishing from an admin panel.
- Lead tracking.
- Campaign reporting.
- User accounts or client portals.

If such scope is requested, prepare a separate data model, access-control design, retention plan and security review.

## 8. Integrations

- WhatsApp click-to-chat link.
- Email link and enquiry delivery.
- Google Search Console.
- Analytics only after provider and consent decision.
- Maps only after office address is verified.

## 9. Error handling

- Custom not-found page.
- Graceful form failure message.
- Image fallback.
- No uncaught client errors in primary journeys.
- Monitoring/logging appropriate to the chosen hosting plan.

## 10. Portability and maintainability

- Use standard Next.js/React code.
- Pin dependencies and keep lockfile committed.
- Document setup and environment variables.
- Avoid proprietary runtime dependencies unless approved.
- Keep reusable components small and focused.
- Provide README instructions for local development and deployment.
