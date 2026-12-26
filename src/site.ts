/** Details used across the site. Change them here and every page updates. */
export const site = {
  name: 'Open Waves Design',
  email: 'craig@openwavesdesign.com',
  phone: '267-328-5079',
  bookingUrl: 'https://calendly.com/openwavesdesign/discovery',
  bookingLabel: 'Book a free 15-minute call',
  hubspot: { region: 'na2', portalId: '242375212', formId: '0eb6a393-9431-4872-a334-42336221d6af' },
  social: [
    { name: 'Instagram', url: 'https://instagram.com/openwavesdesign' },
    { name: 'Threads', url: 'https://www.threads.com/@openwavesdesign' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/craigtallen' },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'Case Studies', href: '/case-studies/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

/** Draft prices from the home page plan. Confirm them before launch. */
export const prices = { audit: '$750', session: '$300' };

/** Every photo the site uses. Files go in src/assets/photos/ with these names. */
export const photos: Record<string, { alt: string; shot: string }> = {
  'craig-hero': { alt: 'Craig Allen, founder of Open Waves Design', shot: 'You, head and shoulders, smiling at the camera' },
  'craig-about': { alt: 'Craig Allen working at his desk', shot: 'You at your desk or in your studio' },
  'craig-client': { alt: 'Craig talking through a plan with a small business owner', shot: 'You talking with a client over a laptop or notebook' },
  'website-project': { alt: 'A website being planned with sketches and a laptop', shot: 'A website in progress: sketches, a laptop, your hands' },
  'jos-desserts': { alt: 'The Jo’s Desserts website', shot: 'Jo’s Desserts website or decorated cookies' },
  'dan-tremblay-music': { alt: 'Dan Tremblay, piano teacher in Ottawa', shot: 'Dan Tremblay at the piano, or his website' },
};
