// Public information only. Never put secret keys or members-only Zoom URLs here.
export const membership = {
  name: 'Virtual Somatic Dance Membership',
  price: '$40',
  interval: 'month',
  frequency: 'Two live virtual sessions per week',
  // Confirm currency, policies, schedule, and automation before opening enrollment.
  checkoutUrl: '',
  portalUrl: '',
  enrollmentOpen: false,
  enquiryUrl: 'mailto:giselle@ggempowers.com?subject=Virtual%20Somatic%20Dance%20Membership',
  practice: '[Add Giselle’s approved description of somatic dance: how body awareness, music, and movement come together in her sessions.]',
  benefits: [
    { title: 'A little space for yourself.', body: '[Describe how the practice offers time for personal attention and reflection.]' },
    { title: 'Room to express yourself.', body: '[Describe the role of movement and self-expression without promising specific results.]' },
    { title: 'A rhythm to return to.', body: 'Two live sessions each week make space for an ongoing practice from home.' },
  ],
  audience: '[Describe who Giselle welcomes, whether beginners are included, age requirements, and any access or participation considerations.]',
  expectations: '[Describe the session flow, guidance, music, camera expectations, and options to adapt or pause movement.]',
  schedule: [
    { title: 'Weekly session one', time: '[Day, start time, and time zone]', duration: '[Session length]' },
    { title: 'Weekly session two', time: '[Day, start time, and time zone]', duration: '[Session length]' },
  ],
  currencyNote: '[Billing currency and any applicable taxes to be confirmed.]',
  cancellationPolicy: '[Confirm whether cancellation takes effect immediately or at the end of the paid month, and how access is affected.]',
  refundPolicy: '[Add the approved refund policy.]',
  accessInstructions: '[Confirm when the welcome email is sent and how members receive their Zoom links.]',
  // Only approved reviews for this membership/practice, with permission to publish.
  reviews: [] as { quote: string; attribution: string }[],
};

// Fail closed: an HTTPS Stripe link alone must not open an unfinished membership.
export function stripeLink(value: string, hostname: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === hostname && !url.username && !url.password
      ? url.href : undefined;
  } catch { return undefined; }
}
