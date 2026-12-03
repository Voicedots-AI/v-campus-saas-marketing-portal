import { CONTACT_EMAIL, WEB3FORMS_ACCESS_KEY } from '../data/company.js';
export const DEMO_RECIPIENT = CONTACT_EMAIL;
export const DEMO_ENDPOINT = 'https://api.web3forms.com/submit';
export const DEMO_ACCESS_KEY = WEB3FORMS_ACCESS_KEY;
export const DIRECT_SUBMISSION = Boolean(DEMO_ACCESS_KEY);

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

export function sendDemoRequest(values, fetcher = fetch, accessKey = DEMO_ACCESS_KEY) {
  return sendPayload(demoPayload(values), fetcher, accessKey);
}

export function sendContactRequest(values, fetcher = fetch, accessKey = DEMO_ACCESS_KEY) {
  return sendPayload(contactPayload(values), fetcher, accessKey);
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

async function sendPayload(payload, fetcher, accessKey) {
  if (!accessKey) return emailDraft(payload);
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(accessKey)) {
    throw new DemoRequestError('configuration', 'The enquiry service is not configured correctly. Please email our team directly.');
  }
  const { _subject, Message, Requirements, ...fields } = payload;
  const response = await fetcher(DEMO_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, access_key: accessKey, subject: _subject, from_name: 'V Campus website', message: Message || Requirements || 'Not provided' }),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json();
  if (!response.ok || data.success !== true) {
    throw new DemoRequestError('rejected', 'Your request was not accepted. Please retry or email our team directly.');
  }
  return { mode: 'submitted' };
}
