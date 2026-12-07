# 13 — Deployment and Operations

## 1. Hosting

Client preference: Vercel.

The final repository should be connected to the approved Vercel project. Preview deployments should be used for review before production release.

## 2. Environments

Recommended:
- Local development.
- Preview/staging deployment.
- Production deployment.

Keep environment variables separate by environment.

## 3. Deployment checklist

- [ ] Confirm repository and default branch.
- [ ] Confirm package manager and lockfile.
- [ ] Confirm build command.
- [ ] Configure environment variables.
- [ ] Run lint/type checks.
- [ ] Run production build locally.
- [ ] Deploy preview.
- [ ] Review on desktop and mobile.
- [ ] Obtain FLC approval.
- [ ] Connect final custom domain.
- [ ] Verify HTTPS.
- [ ] Confirm canonical URL.
- [ ] Deploy production.
- [ ] Test contact form and WhatsApp.
- [ ] Verify Search Console and sitemap.

## 4. Domain and DNS

The final domain is not yet supplied.

When connecting a domain:
- Follow the exact DNS records shown by Vercel.
- Do not blindly replace nameservers.
- Preserve existing MX, SPF, DKIM and DMARC records so company email is not interrupted.
- If email stops working after DNS changes, inspect the mail-related DNS records before making further changes.
- Verify HTTPS and redirects after propagation.

## 5. Rollback

- Keep the last known-good production deployment.
- Use Vercel deployment rollback if a release causes a critical issue.
- Do not delete the previous deployment until the new version is verified.

## 6. Maintenance

Recommended maintenance:
- Review enquiry delivery.
- Monitor broken links and form errors.
- Update dependencies periodically.
- Review Search Console indexing and Core Web Vitals.
- Refresh portfolio only with approved material.
- Check contact details and social links periodically.
- Renew domain and any paid service subscriptions on time.

## 7. Handover

Provide FLC with:
- Repository access.
- Vercel project access.
- Domain/DNS ownership details.
- Environment-variable inventory (not secret values in documentation).
- Build/deployment instructions.
- Content update procedure.
- Search Console ownership.
- List of third-party services and renewal requirements.
