export const site = {
  name: 'Denys Ivanenko',
  title: 'Game Designer & Producer',
  // Positioning line. Kept deliberately concrete - target is RPG / PC & console,
  // but the evidence spans premium PC, mobile f2p and social casino.
  tagline:
    'Game designer and producer working from concept to in-engine implementation - shipped premium PC/console in Unreal Engine 5, and mobile free-to-play measured in A/B tests.',
  location: 'Warsaw, Poland',
  email: 'denys.ivanenko.official@gmail.com',
  phone: '+48 792 577 124',
  linkedin: 'https://linkedin.com/in/denys-ivanenko',
  linkedinLabel: 'linkedin.com/in/denys-ivanenko',
  // Work authorization: Poland only. UKR temporary-protection status is a Polish
  // residence/work basis, NOT an EU-wide work right. Never widen this wording.
  // workAuthorization: 'Authorized to work in Poland - no sponsorship required.',
  seniority: 'Senior IC or Lead',
  focus: 'game design + production',
  description:
    'Portfolio of Denys Ivanenko - game designer and producer. Zoochosis, D.E.S.P.A., Sortica, Clash of Coins and more, across premium PC/console and mobile free-to-play.', 
  };

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/about', label: 'About' },
];

/**
 * Headline numbers for the home page.
 * Every figure here is `verified` in MASTER_EXPERIENCE.md. Large claims carry
 * their mechanism in `note` - that qualifier must travel with the number.
 */
export const headlineMetrics = [
  {
    value: '67,000',
    unit: 'copies',
    label: 'Zoochosis, first two months on Steam',
    note: '2,600 peak concurrent players. Premium PC/console survival horroк simulator.',
    href: '/work/zoochosis',
  },
  {
    value: '20% → 60%',
    unit: 'd1 retention',
    label: 'Sortica, level-curve experiments',
    note: 'Cumulative across many experiments over ~1.5 months, from a poor 20% baseline. Amplitude-measured.',
    href: '/work/sortica',
  },
  {
    value: '7×',
    unit: 'faster specs',
    label: 'AI tooling built for the team at Burny Games',
    note: 'Timed before/after on real specs. 5-6 concurrent users across disciplines, still in production use.',
    href: '/work/sortica',
  },
  {
    value: '200+',
    unit: 'A/B tests',
    label: 'Across social casino and casual puzzle',
    note: '100+ at MURKA (2020-22, four titles); 100+ on Colorwood Sort, of which ~80 won and shipped to all players.',
    href: '/work/colorwood-sort',
  },
];
