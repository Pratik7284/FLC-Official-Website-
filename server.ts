import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { validateEnquiryPayload } from './src/lib/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Sliding-window in-memory rate limit (per IP, 5 submissions per 15 min)
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBucket.set(ip, recent);
  return false;
}

const SITEMAP_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/integrated-campaigns',
  '/services/video-production',
  '/services/television-broadcast',
  '/services/print-publishing',
  '/services/radio-podcasts',
  '/services/digital-social',
  '/services/cinema-activations',
  '/services/on-ground-activations',
  '/services/custom-engagement',
  '/work',
  '/case-studies',
  '/team',
  '/contact',
  '/privacy-policy',
];

function resolveBaseUrl(req: Request): string {
  const configured = (process.env.CANONICAL_URL || process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured;
  }
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n'),
    );
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const lastmod = new Date().toISOString().split('T')[0];
    const urls = SITEMAP_ROUTES.map(
      (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : route.startsWith('/services') ? '0.8' : '0.7'}</priority>\n  </url>`,
    ).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
  });

  // Contact / Campaign Enquiry API
  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many enquiries submitted recently. Please wait a few minutes or message us on WhatsApp.',
      });
      return;
    }

    const validation = validateEnquiryPayload(req.body);
    if (!validation.valid || !validation.sanitized) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        errors: validation.errors,
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    const toEmail = (process.env.CONTACT_TO_EMAIL || 'anusha@flcmediasolutions.com').trim();
    const fromEmail = (process.env.CONTACT_FROM_EMAIL || '').trim();

    if (!resendApiKey || !fromEmail) {
      res.status(503).json({
        ok: false,
        code: 'EMAIL_PROVIDER_NOT_CONFIGURED',
        message:
          'Automated form delivery is pending email provider configuration on the server. Please send your enquiry directly via WhatsApp or email below.',
      });
      return;
    }

    const { fullName, email, company, phone, service, message } = validation.sanitized;

    try {
      const textBody = [
        'New Campaign Enquiry — Four Leaf Clover Media Solutions LLP',
        '',
        `Name: ${fullName}`,
        `Work Email: ${email}`,
        company ? `Organisation: ${company}` : null,
        phone ? `Phone: ${phone}` : null,
        service ? `Service Interest: ${service}` : null,
        '',
        'Message:',
        message,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Website Enquiry: ${fullName}${company ? ` (${company})` : ''}`,
          text: textBody,
        }),
      });

      if (!response.ok) {
        res.status(502).json({
          ok: false,
          code: 'EMAIL_DELIVERY_FAILED',
          message:
            'We could not deliver your enquiry through the form right now. Please contact us directly on WhatsApp or email.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        code: 'SENT',
        message: 'Thank you. Your campaign enquiry has been sent to our team.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        code: 'EMAIL_DELIVERY_FAILED',
        message:
          'Unable to reach the mail service at the moment. Please reach us directly via WhatsApp or email.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FLC Media Solutions server listening on port ${PORT}`);
  });
}

startServer();
