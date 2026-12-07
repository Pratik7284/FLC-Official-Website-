export interface EnquiryPayload {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  honeypot?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryPayload | 'form', string>>;
  sanitized?: Omit<EnquiryPayload, 'honeypot'>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateEnquiryPayload(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object') {
    return { valid: false, errors: { form: 'Invalid enquiry payload.' } };
  }

  const raw = input as Record<string, unknown>;
  const honeypot = sanitizeText(raw.honeypot, 120);
  if (honeypot.length > 0) {
    return { valid: false, errors: { form: 'Automated submission rejected.' } };
  }

  const fullName = sanitizeText(raw.fullName, 120);
  const email = sanitizeText(raw.email, 160).toLowerCase();
  const company = sanitizeText(raw.company, 140);
  const phone = sanitizeText(raw.phone, 30);
  const service = sanitizeText(raw.service, 120);
  const message = sanitizeText(raw.message, 2500);

  const errors: Partial<Record<keyof EnquiryPayload | 'form', string>> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (message.length < 15) {
    errors.message = 'Please share a brief overview of your campaign or requirement (at least 15 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      email,
      company,
      phone,
      service,
      message,
    },
  };
}
