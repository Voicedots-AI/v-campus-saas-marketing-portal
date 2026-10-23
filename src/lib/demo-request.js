export const DEMO_RECIPIENT = 'voicedotsio@gmail.com';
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

export async function sendDemoRequest(values, fetcher = fetch) {
  const response = await fetcher(DEMO_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(demoPayload(values)),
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
