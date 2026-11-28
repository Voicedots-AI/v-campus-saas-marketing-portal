import { CONTACT_EMAIL } from '../data/company.js';
export const DEMO_RECIPIENT = CONTACT_EMAIL;
export const DEMO_ENDPOINT = `https://formsubmit.co/ajax/${DEMO_RECIPIENT}`;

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
    _template: 'table',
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
    _template: 'table',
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

export function sendDemoRequest(values, fetcher = fetch) {
  return sendPayload(demoPayload(values), fetcher);
}

export function sendContactRequest(values, fetcher = fetch) {
  return sendPayload(contactPayload(values), fetcher);
}

async function sendPayload(payload, fetcher) {
  const response = await fetcher(DEMO_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json();
  if (!response.ok || !(data.success === true || data.success === 'true')) {
    if (typeof data.message === 'string' && /needs activation/i.test(data.message)) {
      throw new DemoRequestError('activation_required', `Email delivery is not activated for this website address yet. The website owner must open the latest FormSubmit email at ${DEMO_RECIPIENT} and click “Activate Form”, then retry here.`);
    }
    throw new DemoRequestError('rejected', 'Demo request was not accepted');
  }
  return data;
}
