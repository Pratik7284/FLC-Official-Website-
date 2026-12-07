# 09 — SEO and Google Search Console

## 1. SEO objective

Build a technically sound, crawlable website that clearly describes FLC's services and expertise. SEO can improve discoverability over time, but no developer or agency can guarantee a specific Google position or first-page ranking.

## 2. Keyword strategy

Initial topic clusters to research and validate:
- Healthcare communication agency.
- Healthcare marketing campaigns.
- Patient education campaigns.
- Doctor video production.
- Medical video production.
- Healthcare media solutions.
- Healthcare campaign activation.
- Doctor engagement campaigns.
- Medical content and publishing.
- Healthcare podcast production.
- Healthcare social media campaigns.

These are candidate topics, not validated search-volume findings. Conduct keyword research after geography, target client profile and service priorities are confirmed.

## 3. On-page SEO

Every indexable page should have:
- Unique descriptive title.
- Unique meta description.
- One clear H1.
- Logical H2/H3 structure.
- Descriptive URL slug.
- Canonical URL.
- Useful internal links.
- Descriptive image alt text.
- Crawlable text, not text embedded only in images.
- Open Graph and social sharing metadata.

Avoid keyword stuffing and duplicate page copy.

## 4. Technical SEO

Implement:
- XML sitemap at `/sitemap.xml`.
- `robots.txt`.
- Canonical URLs using the final production domain.
- HTTPS.
- Correct redirects from non-canonical host variants.
- Descriptive URL structure.
- 404 page and correct status codes.
- No accidental `noindex` on production pages.
- Structured data where appropriate and supported by visible facts.
- Mobile-first responsive layout.
- Optimised images and performance.

Do not use the Vercel preview domain as the canonical production domain.

## 5. Structured data

Potential schema types:
- Organization.
- WebSite.
- BreadcrumbList.
- Service.
- VideoObject for public video pages.

Use Person only for team profiles that are approved and visible. Never add fabricated review/rating data, fake addresses, awards, testimonials or unsupported organisation details.

## 6. Google Search Console setup

1. Confirm final custom domain.
2. Open Google Search Console using the FLC-owned Google account.
3. Add a **Domain property** for the final domain.
4. Google will provide a DNS TXT verification record.
5. The domain/DNS owner must add that exact TXT value in the DNS provider.
6. Preserve existing mail-related DNS records (MX, SPF, DKIM and DMARC). Do not replace nameservers or unrelated records just to verify Search Console.
7. Complete verification in Search Console.
8. Submit `https://<final-domain>/sitemap.xml`.
9. Use URL Inspection for the homepage and priority service pages.
10. Monitor indexing, queries, clicks, impressions, CTR, Core Web Vitals, manual actions and security issues.

If Domain property verification is not possible, a URL-prefix property may be used as an alternative.

## 7. SEO content approval

Before publishing:
- Confirm service naming and priority.
- Confirm geographic markets served.
- Confirm claims such as 100+ cities and 12+ languages.
- Confirm whether client names and media partnerships can be named.
- Confirm case-study outcomes and metrics.
- Approve title and meta copy.

## 8. Measurement

Track:
- Search impressions and clicks.
- Queries and landing pages.
- Indexed pages.
- Core Web Vitals.
- Contact and WhatsApp CTA clicks.
- Enquiry submissions.

Analytics installation requires a privacy/consent decision.

## 9. Official references

- Search Console ownership verification: https://support.google.com/webmasters/answer/9008080
- Add a Search Console property: https://support.google.com/webmasters/answer/34592
- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Essentials: https://developers.google.com/search/docs/essentials
