import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const readPage = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
for (const path of ['index.html', 'coaching/index.html', 'somatic-dance/index.html', 'somatic-dance/membership/index.html']) {
  const html = readPage(path);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
  for (const match of html.matchAll(/\bhref="#([^"]+)"/g)) {
    assert.ok(ids.includes(match[1]), `${path}: missing anchor ${match[1]}`);
  }
  assert.ok(html.includes('noindex, nofollow'), `${path}: keep draft indexing disabled`);
}
const home = readPage('index.html');
assert.ok(home.includes('Virtual Somatic Dance Membership | GG Empowers'), 'Membership is the homepage');
assert.ok(home.includes('id="join"') && home.includes('$40'), 'Show membership signup and pricing');
assert.ok(home.includes('id="hero-video"') && home.includes('aria-controls="hero-video"'), 'Membership hero includes the video and playback control');
assert.ok(!home.includes('Your Magnetic'), 'Coaching no longer occupies the homepage');
for (const path of ['index.html', 'somatic-dance/membership/index.html']) {
  const page = readPage(path);
  const paypalUrl = 'https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-51006456B8406793HNJ6MDUQ';
  assert.equal(page.split(`href="${paypalUrl}"`).length - 1, 4, `${path}: three signup triggers and the dialog fallback must use the supplied PayPal plan`);
  assert.ok(page.includes('<dialog') && page.includes('id="paypal-checkout"'), `${path}: include the shared checkout overlay`);
  assert.ok(page.includes('data-plan-id="P-51006456B8406793HNJ6MDUQ"'), `${path}: use the supplied subscription plan`);
  assert.ok(!page.includes('Stripe') && !page.includes('Enrollment is not open yet.'), `${path}: remove obsolete checkout messaging`);
  assert.ok(page.includes('waiver is not applied automatically'), `${path}: disclose the manual waiver before checkout`);
}
assert.ok(readPage('coaching/index.html').includes('id="hero-video"'), 'Preserve coaching page and video');
assert.ok(readPage('somatic-dance/index.html').includes('href="/somatic-dance/membership/"'), 'Keep membership reachable from dance page');
console.log('All four pages verified: homepage membership, pricing, anchors, draft metadata, and preserved coaching page.');
