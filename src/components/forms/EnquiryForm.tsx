import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { COMPANY } from '../../content/company';
import { SERVICES } from '../../content/services';
import { validateEnquiryPayload } from '../../lib/validation';

interface EnquiryFormProps {
  defaultService?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'pending_config'; message: string }
  | { status: 'error'; message: string };

export default function EnquiryForm({ defaultService = '' }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const buildPrefilledWhatsAppUrl = () => {
    const lines = [
      'Hello Four Leaf Clover Media Solutions, I would like to discuss a campaign enquiry.',
      fullName ? `Name: ${fullName}` : null,
      company ? `Organisation: ${company}` : null,
      service ? `Service: ${service}` : null,
      message ? `Brief: ${message}` : null,
    ].filter(Boolean);
    return `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const buildPrefilledMailtoUrl = () => {
    const subject = `Campaign Enquiry${company ? ` — ${company}` : ''}`;
    const body = [
      fullName ? `Name: ${fullName}` : null,
      email ? `Email: ${email}` : null,
      company ? `Organisation: ${company}` : null,
      phone ? `Phone: ${phone}` : null,
      service ? `Service Interest: ${service}` : null,
      '',
      message || 'Hello FLC team, I would like to discuss a campaign.',
    ]
      .filter((item) => item !== null)
      .join('\n');
    return `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryPayload({
      fullName,
      email,
      company,
      phone,
      service,
      message,
      honeypot,
    });

    if (!validation.valid) {
      setFieldErrors(validation.errors as Record<string, string>);
      setSubmitState({
        status: 'error',
        message: 'Please correct the highlighted fields below before submitting.',
      });
      return;
    }

    setFieldErrors({});
    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          company,
          phone,
          service,
          message,
          honeypot,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setSubmitState({
          status: 'sent',
          message: data.message || 'Thank you. Your enquiry has been delivered to our team.',
        });
        setFullName('');
        setEmail('');
        setCompany('');
        setPhone('');
        setService('');
        setMessage('');
        return;
      }

      if (data.code === 'EMAIL_PROVIDER_NOT_CONFIGURED') {
        setSubmitState({
          status: 'pending_config',
          message:
            data.message ||
            'Automated form delivery is pending email provider configuration. Use the pre-filled WhatsApp or email options below to send your brief directly.',
        });
        return;
      }

      if (data.errors) {
        setFieldErrors(data.errors);
      }

      setSubmitState({
        status: 'error',
        message:
          data.message ||
          'We could not submit your enquiry right now. Please contact us directly on WhatsApp or email.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network interruption prevented submission. You can send your brief directly via WhatsApp or email.',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="flc-website">Leave this field empty</label>
        <input
          id="flc-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-[#111512]">
            Full Name <span className="text-[#386933]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] placeholder-[#555D57]/60 focus:border-[#4B9347] focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#111512]">
            Work Email Address <span className="text-[#386933]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] placeholder-[#555D57]/60 focus:border-[#4B9347] focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-xs font-semibold text-[#111512]">
            Organisation / Brand
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Hospital, pharma brand, or company"
            className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] placeholder-[#555D57]/60 focus:border-[#4B9347] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[#111512]">
            Phone / WhatsApp Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] placeholder-[#555D57]/60 focus:border-[#4B9347] focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-xs font-semibold text-[#111512]">
          Service Interested In
        </label>
        <select
          id="service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] focus:border-[#4B9347] focus:outline-none"
        >
          <option value="">Integrated 360-Degree Campaign (General Enquiry)</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-[#111512]">
          Campaign Brief or Requirement <span className="text-[#386933]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your communication objectives, target audience, channels, or timelines..."
          className="mt-1.5 w-full rounded-lg border border-[#111512]/15 bg-white px-3.5 py-2.5 text-sm text-[#111512] placeholder-[#555D57]/60 focus:border-[#4B9347] focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
        )}
      </div>

      <p className="text-xs leading-relaxed text-[#555D57]">
        Safeguard notice: This enquiry form is for corporate and campaign communication enquiries only. Please do not submit personal patient medical records or clinical health information.
      </p>

      {submitState.status === 'sent' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-[#4B9347]/40 bg-[#4B9347]/10 p-4 text-sm text-[#111512]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#386933]" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      {submitState.status === 'pending_config' && (
        <div
          role="status"
          className="space-y-3 rounded-lg border border-amber-700/30 bg-amber-50 p-4 text-sm text-[#111512]"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Direct Hand-Off Required (Mail Service Pending Configuration)</p>
              <p className="mt-1 text-xs leading-relaxed text-[#555D57]">
                {submitState.message}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={buildPrefilledWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#4B9347] px-4 py-2 text-xs font-semibold text-white hover:bg-[#386933]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send Brief on WhatsApp</span>
            </a>
            <a
              href={buildPrefilledMailtoUrl()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#111512]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111512] hover:bg-[#ECEAE3]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in Email Client</span>
            </a>
          </div>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-700/25 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <p>{submitState.message}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitState.status === 'submitting'}
          className="inline-flex items-center gap-2 rounded-lg bg-[#111512] px-6 py-3 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#386933] disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitState.status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}
