import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_ENDPOINT, DemoRequestError, demoPayload, contactPayload, sendDemoRequest, sendContactRequest } from '../src/lib/demo-request.js';

function enquiry() {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    fullName: 'Demo Test', email: 'test@example.com', organization: 'Test organization',
    designation: 'Placement director', phone: '+91 98765 43210',
    institutionType: 'College', campuses: '0', volume: '100',
    preferredDate: '2026-12-01', preferredTime: '14:30', timezone: 'Asia/Kolkata',
    requirements: 'Discuss assessment workflows.', consent: 'on',
  })) data.set(key, value);
  data.append('solutions', 'AI Interviews');
  data.append('solutions', 'Competency Intelligence');
  return data;
}

test('demo email includes all details, preferences and explicit consent choices', () => {
  const payload = demoPayload(enquiry());
  assert.equal(payload.email, 'test@example.com');
  assert.equal(payload.name, 'Demo Test');
  assert.equal(payload.Organization, 'Test organization');
  assert.equal(payload.Campuses, '0');
  assert.equal(payload['Solutions of interest'], 'AI Interviews, Competency Intelligence');
  assert.equal(payload['Preferred date'], '2026-12-01');
  assert.equal(payload['Preferred time'], '14:30');
  assert.equal(payload.Timezone, 'Asia/Kolkata');
  assert.equal(payload['Contact consent'], 'Yes');
  assert.equal(payload['Product updates'], 'No');
  assert.equal(payload.Duration, '30 minutes');
});

test('optional fields have readable defaults and marketing consent is opt-in', () => {
  const values = new FormData();
  values.set('marketing', 'on');
  const payload = demoPayload(values);
  assert.equal(payload['Preferred date'], 'Flexible');
  assert.equal(payload['Solutions of interest'], 'Not specified');
  assert.equal(payload['Product updates'], 'Yes');
  assert.equal(payload['Contact consent'], 'No');
});

test('contact enquiries send the actual message and type to the same recipient', async () => {
  const values = enquiry();
  values.set('enquiryType', 'Employer participation');
  const payload = contactPayload(values);
  assert.equal(payload.Message, 'Discuss assessment workflows.');
  assert.equal(payload['Enquiry type'], 'Employer participation');
  assert.equal(payload._subject, 'v campus — contact enquiry');
  assert.equal(payload['Contact consent'], 'Yes');
  assert.equal(payload.Duration, undefined);
  await sendContactRequest(values, async (url, options) => {
    assert.equal(url, DEMO_ENDPOINT);
    assert.deepEqual(JSON.parse(options.body), payload);
    return Response.json({ success: 'true' });
  });
  await assert.rejects(sendContactRequest(values, async () => Response.json({ success: 'false' })));
});

test('request uses only the fixed recipient and preserves reply email', async () => {
  for (const success of [true, 'true']) {
    await sendDemoRequest(enquiry(), async (url, options) => {
      assert.equal(url, 'https://formsubmit.co/ajax/voicedotsio@gmail.com');
      assert.equal(url, DEMO_ENDPOINT);
      assert.equal(options.method, 'POST');
      assert.equal(JSON.parse(options.body).email, 'test@example.com');
      assert.ok(options.signal instanceof AbortSignal);
      return Response.json({ success });
    });
  }
});

test('activation-required, provider rejection, and missing success never count as sent', async () => {
  for (const body of [
    { success: 'false', message: 'This form needs Activation.' },
    { success: false }, {}, { success: 'unexpected' },
  ]) {
    await assert.rejects(sendDemoRequest(enquiry(), async () => Response.json(body)));
  }
});

test('activation response explains the required owner action for the current website address', async () => {
  await assert.rejects(
    sendDemoRequest(enquiry(), async () => Response.json({ success: 'false', message: 'This form needs Activation.' })),
    error => error instanceof DemoRequestError
      && error.code === 'activation_required'
      && error.message.includes('this website address')
      && error.message.includes('voicedotsio@gmail.com')
      && error.message.includes('Activate Form'),
  );
});

test('HTTP errors, malformed responses, network errors and timeouts allow failure handling', async () => {
  await assert.rejects(sendDemoRequest(enquiry(), async () => Response.json({ success: true }, { status: 500 })));
  await assert.rejects(sendDemoRequest(enquiry(), async () => new Response('<html>Service unavailable</html>')));
  await assert.rejects(sendDemoRequest(enquiry(), async () => { throw new TypeError('Network unavailable'); }));
  await assert.rejects(sendDemoRequest(enquiry(), async () => { throw new DOMException('Timed out', 'TimeoutError'); }));
});
