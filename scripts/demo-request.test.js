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

test('contact draft retains the message, type and fixed recipient without a network request', async () => {
 const values=enquiry(); values.set('enquiryType','Employer participation');
 const result=await sendContactRequest(values,()=>{throw new Error('Draft must not send');},'');
 assert.equal(result.mode,'draft');
 const url=new URL(result.mailto);
 assert.equal(url.pathname,'mohasina@voicedots.io');
 assert.equal(url.searchParams.get('subject'),'v campus — contact enquiry');
 assert.match(url.searchParams.get('body'),/Message: Discuss assessment workflows\./);
 assert.match(result.body,/Enquiry type: Employer participation/);
 assert.match(result.body,/\r\n/);
});

test('demo draft encodes special characters and preserves full content', async () => {
 const values=enquiry(); const message='A&B + growth? #720°\nதமிழ் and café 😃';
 values.set('requirements',message);values.set('fullName','A & B');
 const result=await sendDemoRequest(values,()=>{throw new Error('No network');},'');
 const url=new URL(result.mailto);
 assert.equal(url.pathname,'mohasina@voicedots.io');
 assert.equal(url.searchParams.get('body'),result.body);
 assert.ok(result.body.includes(message));assert.ok(result.body.includes('name: A & B'));
 assert.equal(url.searchParams.get('subject'),'v campus — 30-minute demo request');
 assert.match(result.body,/Solutions of interest: AI Interviews, Competency Intelligence/);
 assert.match(result.body,/Preferred time: 14:30/);
});

const endpoint='11111111-2222-3333-4444-555555555555';
test('configured Web3Forms sends both forms and requires a positive response', async () => {
 for(const send of [sendDemoRequest,sendContactRequest]){
  const result=await send(enquiry(),async(url,options)=>{
   assert.equal(url,DEMO_ENDPOINT);assert.equal(options.method,'POST');
   assert.equal(options.headers.Accept,'application/json');
   assert.equal(JSON.parse(options.body).email,'test@example.com');
   assert.equal(JSON.parse(options.body).access_key,endpoint);
   assert.equal(JSON.parse(options.body).message,'Discuss assessment workflows.');
   assert.ok(JSON.parse(options.body).subject.includes('v campus'));
   assert.ok(options.signal instanceof AbortSignal);return Response.json({success:true});
  },endpoint);
  assert.equal(result.mode,'submitted');
 }
});

test('invalid access keys never trigger a submission',async()=>{
 for(const url of ['https://example.com/f/test','http://formspree.io/f/test','https://formspree.io.evil.test/f/test','https://formspree.io/f/FORM_ID','https://formspree.io/f/']){
  await assert.rejects(sendDemoRequest(enquiry(),()=>{throw Error('Must not send');},url), e=>e instanceof DemoRequestError&&e.code==='configuration');
 }
});

test('provider rejection, rate limits, malformed data and network failures stay failures',async()=>{
 for(const response of [Response.json({success:false}),Response.json({}),Response.json({success:true},{status:429}),new Response('<html>Error</html>')])
  await assert.rejects(sendDemoRequest(enquiry(),async()=>response,endpoint));
 for(const error of [new TypeError('Network unavailable'),new DOMException('Timeout','TimeoutError')])
  await assert.rejects(sendDemoRequest(enquiry(),async()=>{throw error},endpoint));
});
