import { readFileSync, statSync } from 'node:fs';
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
  assert.ok(html.includes('id="newsletter-popup"') && html.includes('data-newsletter-signup'), `${path}: include newsletter dialog and manual trigger`);
  assert.ok(html.includes('data-src="https://eepurl.com/iW34KY"') && !/<iframe[^>]*\ssrc="https:\/\/eepurl.com\/iW34KY"/.test(html), `${path}: Mailchimp loads only after opening signup`);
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
  const aboutVideo = page.match(/<video\b[^>]*id="about-video"[^>]*>/)?.[0];
  assert.ok(aboutVideo && ['autoplay', 'muted', 'loop', 'playsinline', 'controls'].every(attribute => new RegExp(`\\b${attribute}\\b`).test(aboutVideo)), `${path}: About video has muted autoplay and playback controls`);
  for (const asset of ['/videos/about-dscf3289.mp4', '/images/about-dscf3289.webp']) {
    const size = statSync(new URL(`../dist${asset}`, import.meta.url)).size;
    assert.ok(page.includes(asset) && size > 0 && size < 25 * 1024 * 1024, `${path}: About media exists and fits Pages limits`);
  }
  const voices = page.slice(page.indexOf('<section class="wrap section-space member-voices'), page.indexOf('<section id="join"'));
  assert.equal((voices.match(/<video\b/g) || []).length, 4, `${path}: all four video testimonials`);
  assert.equal((voices.match(/<figure\b/g) || []).length, 28, `${path}: 24 unique written reviews and four videos`);
  assert.ok(voices.includes('Read full feedback') && /More voices &(?:amp;)? experiences/.test(voices), `${path}: expandable feedback`);
  assert.ok(!voices.includes('autoplay'), `${path}: testimonial videos must play on demand`);
  assert.ok(!voices.includes('source-media') && !voices.includes('.jpg'), `${path}: private screenshots stay out of the page`);
  for (const match of voices.matchAll(/(?:src|poster)="(\/(?:videos|images)\/testimonials\/[^\"]+)"/g)) {
    const asset = statSync(new URL(`../dist${match[1]}`, import.meta.url));
    assert.ok(asset.size > 0 && asset.size < 25 * 1024 * 1024, `${match[1]}: valid asset under Pages per-file limit`);
  }
}
assert.ok(readPage('coaching/index.html').includes('id="hero-video"'), 'Preserve coaching page and video');
assert.ok(readPage('somatic-dance/index.html').includes('href="/somatic-dance/membership/"'), 'Keep membership reachable from dance page');
console.log('All four pages verified, including mixed testimonials, local media assets, pricing, anchors, and checkout.');
