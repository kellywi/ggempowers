// Public information only. Never put secret keys or members-only Zoom URLs here.
export const membership = {
  name: 'Virtual Somatic Dance Membership',
  price: '$40',
  interval: 'month',
  frequency: 'Two live virtual sessions per week',
  introductoryOffer: 'Register before December 31, 2026, to qualify for a first-month fee waiver handled personally by Giselle. PayPal checkout is set to $40 per month; the waiver is not applied automatically. Contact Giselle before checkout to arrange it.',
  checkoutUrl: 'https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-51006456B8406793HNJ6MDUQ',
  // PayPal client IDs are public identifiers; never add a client secret here.
  paypalClientId: 'AdBhkWxyw6IwXNjPRGY95gFFDg-9tMXK9UKKLJoOQX7ZfY2YHFJY9GH2DePJadnqwSZKzrB3tHfS5TZz',
  paypalPlanId: 'P-51006456B8406793HNJ6MDUQ',
  enrollmentOpen: true,
  enquiryUrl: 'mailto:giselle@ggempowers.com?subject=Virtual%20Somatic%20Dance%20Membership',
  practice: 'The Somatic Activated Healing (SAH) Method is a wellness practice that uses movement, breathwork, meditation, and affirmation to facilitate emotional and physical well-being. It’s a “bottom-up” approach, focusing on the body and sensations as the entry point for self-discovery and healing, rather than thoughts and memories. This method aims to help individuals release emotional baggage, build nervous system resilience, and experience a deeper connection with their authentic selves.',
  about: [
    'Giselle of GG Empowers is a certified, trauma-informed Transformational Somatic Dance Coach and Retreat Organizer specializing in Somatic Dance, Sound Meditation, and Mindfulness. She has experience facilitating for festivals, retreats, corporate events, wellness studios, and other large events, as well as 1:1 and group coaching virtually.',
    'With a decade of experience in sound meditation, six years of experience in coaching, and a trauma-informed Somatic Dance Certification, you are in exceptional hands.',
  ],
  benefits: [
    { title: 'Feel at home in your body.', body: 'Notice your breath and sensations, and explore movement at your own pace.' },
    { title: 'Make room for your feelings.', body: 'Give your emotions space for expression, without needing to find the perfect words or change what you feel.' },
    { title: 'Meet grief with compassion.', body: 'Make space for the tenderness of loss, offering yourself patience rather than pressure to move on.' },
    { title: 'Find clarity and renewed energy.', body: 'Step away from the demands of your day and take time to notice your focus, mood, and energy.' },
    { title: 'Connect with yourself and others.', body: 'Listen to your own experience while sharing a practice with others, making room for both individuality and connection.' },
    { title: 'Live with intention and freedom.', body: 'Explore what matters to you, express yourself in your own way, and bring that awareness into everyday choices.' },
  ],
  audience: 'These sessions are trauma-informed, accessible for all mobility levels, clearly structured and guided, fun, and expressive. They are an excellent complement to talk therapy and physical therapy.',
  expectations: 'While Somatic Dance can be customized to meet your unique needs, there are a couple of core features of this wellness modality.',
  sessionFeatures: ['Trauma-informed', 'Accessible for all mobility levels', 'Clearly structured and guided', 'A complement to talk therapy and physical therapy', 'Fun and expressive'],
  facilitationExperience: ['Philadelphia Folk Festival', 'Sheppard Pratt', 'Elizabeth Glaser Pediatric AIDS Foundation', 'Shyr Wellness International Retreats'],
  soundMeditation: 'Using the soothing sounds of singing bowls, chimes, drums, and her own voice, Giselle of GG Empowers combines her background in meditation with her musical training to expertly create a soundscape journey. She guides you to explore your inner world at new depths in a way that is both stimulating and restful. Giselle is a certified trauma-informed coach and a certified Level Two Educator of Sound Healing through the American Yoga Council. She has over two decades of musical training and has practiced meditation for 18 years. She has studied at the Mountain Cloud Zen Center in the Sambo Zen tradition. Musicians have described her as a "sound healer for musicians."',
  soundInvitation: 'Experience bliss and unconditional self-love.',
  schedule: [
    { title: 'Tuesday sessions', time: 'Every Tuesday · 10:00 a.m. Eastern', startsOn: '2026-12-22', startsLabel: 'December 22, 2026', duration: '1 hour' },
    { title: 'Thursday sessions', time: 'Every Thursday · 7:00 p.m. Eastern', startsOn: '2027-01-07', startsLabel: 'January 7, 2027', duration: '1 hour' },
  ],
  currencyNote: 'Billed in USD. No tax.',
  cancellationPolicy: 'Cancel anytime. Your membership renews automatically at $40 per month until you cancel. No refunds.',
  refundPolicy: 'No refunds.',
  accessInstructions: 'Shortly after registration, two separate Google Calendar invitations with the Zoom link will be emailed to you for your RSVP. Be sure to keep your RSVP current, as this is how GG Empowers will know to keep you updated on the sessions should any changes happen.',
};

// Accept only the PayPal-hosted subscription checkout for this membership.
export function paypalSubscriptionLink(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.paypal.com'
      && url.pathname === '/webapps/billing/plans/subscribe'
      && url.searchParams.get('plan_id') === 'P-51006456B8406793HNJ6MDUQ'
      && !url.username && !url.password
      ? url.href : undefined;
  } catch { return undefined; }
}
