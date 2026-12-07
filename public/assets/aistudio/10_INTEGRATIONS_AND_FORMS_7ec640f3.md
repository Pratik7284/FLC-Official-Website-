# 10 — Integrations and Forms

## 1. Confirmed contact details

- WhatsApp: `+91 98204 32504`
- Email: `anusha@flcmediasolutions.com`

These details were supplied directly by the client. Confirm that the number is an official public business contact and the email inbox is monitored before launch.

## 2. WhatsApp click-to-chat

International-format URL:
`https://wa.me/919820432504`

Suggested prefilled message:
“Hello Four Leaf Clover Media Solutions, I would like to discuss a campaign enquiry.”

The user must actively click the link; the website must not initiate messages automatically.

## 3. Email

Use:
`mailto:anusha@flcmediasolutions.com`

Do not display the legacy PDF email as the primary contact unless FLC reconfirms it.

## 4. Enquiry form

Suggested fields:
- Name.
- Work email.
- Company/organisation.
- Phone.
- Service interest.
- Message.

The exact fields and mandatory/optional status require approval.

## 5. Form submission architecture

Recommended flow:
1. Visitor completes the form.
2. Client-side validation provides immediate usability feedback.
3. Form posts securely to a server-side endpoint or approved form service.
4. Server validates and sanitises input.
5. Spam/rate-limit controls run.
6. Email provider sends enquiry to the approved FLC inbox.
7. Server returns success/failure.
8. UI displays accurate status.

Do not put email-provider API keys in client-side JavaScript.

## 6. Form states

- Idle.
- Validation error.
- Submitting.
- Success — only after confirmed successful delivery/acceptance by the endpoint.
- Failure — show retry or alternative contact details.

Do not claim that a message has been sent if the endpoint is not configured.

## 7. Provider decision

TBC:
- Transactional email provider.
- Sender domain and verification.
- Destination inbox (currently proposed as `anusha@flcmediasolutions.com`).
- Spam protection.
- Rate limiting.
- Form retention policy.

## 8. Other integrations

Potential later integrations, only if approved:
- Google Analytics 4 or another analytics provider.
- Google Tag Manager.
- Google Maps after address confirmation.
- Video hosting/embedding.
- CMS.

No social URLs, map coordinates or third-party API keys should be guessed.
