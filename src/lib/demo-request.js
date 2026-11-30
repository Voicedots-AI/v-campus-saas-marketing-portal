import { CONTACT_EMAIL } from '../data/company.js';
export const DEMO_RECIPIENT = CONTACT_EMAIL;
export const DEMO_ENDPOINT = import.meta.env?.VITE_FORMSPREE_ENDPOINT?.trim() || '';
export const DIRECT_SUBMISSION = Boolean(DEMO_ENDPOINT);

export class DemoRequestError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'DemoRequestError';
    this.code = code;
  }
}

export function demoPayload(values) {
  return {
    _subject: 'v campus — 30-minute demo request',
    name: values.get('fullName'),
    email: values.get('email'),
    Organization: values.get('organization'),
    Designation: values.get('designation'),
    Phone: values.get('phone') || 'Not provided',
    'Organization type': values.get('institutionType') || 'Not provided',
    Campuses: values.get('campuses') || 'Not provided',
    'Student or candidate volume': values.get('volume') || 'Not provided',
    'Solutions of interest': values.getAll('solutions').join(', ') || 'Not specified',
    'Preferred date': values.get('preferredDate') || 'Flexible',
    'Preferred time': values.get('preferredTime') || 'Flexible',
    Timezone: values.get('timezone'),
    Requirements: values.get('requirements') || 'Not provided',
    'Contact consent': values.has('consent') ? 'Yes' : 'No',
    'Product updates': values.has('marketing') ? 'Yes' : 'No',
    Duration: '30 minutes',
  };
}

export function contactPayload(values) {
  return {
    _subject: 'v campus — contact enquiry',
    name: values.get('fullName'),
    email: values.get('email'),
    Organization: values.get('organization'),
    Designation: values.get('designation') || 'Not provided',
    Phone: values.get('phone') || 'Not provided',
    'Enquiry type': values.get('enquiryType'),
    Message: values.get('requirements'),
    'Contact consent': values.has('consent') ? 'Yes' : 'No',
    'Product updates': values.has('marketing') ? 'Yes' : 'No',
  };
}

export function sendDemoRequest(values, fetcher = fetch, endpoint = DEMO_ENDPOINT) {
  return sendPayload(demoPayload(values), fetcher, endpoint);
}

export function sendContactRequest(values, fetcher = fetch, endpoint = DEMO_ENDPOINT) {
  return sendPayload(contactPayload(values), fetcher, endpoint);
}

export function emailDraft(payload) {
  const body = Object.entries(payload)
    .filter(([key]) => !key.startsWith('_'))
    .map(([key, value]) => `${key}: ${value ?? ''}`)
    .join('\r\n');
  return {
    mode: 'draft', body,
    mailto: `mailto:${DEMO_RECIPIENT}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`,
  };
}

async function sendPayload(payload, fetcher, endpoint) {
  if (!endpoint) return emailDraft(payload);
  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    throw new DemoRequestError('configuration', 'The enquiry service is not configured correctly. Please email our team directly.');
  }
  const response = await fetcher(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json();
  if (!response.ok || data.ok !== true) {
    throw new DemoRequestError('rejected', 'Your request was not accepted. Please retry or email our team directly.');
  }
  return { mode: 'submitted' };
}
