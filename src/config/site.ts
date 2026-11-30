/**
 * Central site configuration.
 * Update business details here — components read from this file,
 * so nothing needs to be edited in multiple places.
 */

export const site = {
  name: 'Ulises Gatica',
  descriptor: 'Digital Marketing & Web Design',
  tagline: 'Helping Your Business Generate More Leads.',
  description:
    'Ulises Gatica — Digital Marketing & Web Design. Meta Ads, Google Ads, and Website Design. Helping Your Business Generate More Leads.',
  locale: 'en_US',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** Primary call to action used in the header and across the site. */
export const primaryCta: NavItem = { label: 'Get in Touch', href: '/contact' };

/**
 * Contact details.
 * Leave a value as `null` until the real detail is confirmed —
 * components hide any channel that is not set.
 */
export const contact: {
  phone: string | null; // Display format, e.g. "(555) 555-5555"
  phoneHref: string | null; // Dialable format, e.g. "+15555555555"
  email: string | null;
  messengerUrl: string | null; // e.g. "https://m.me/<page>"
  location: string | null;
} = {
  phone: null,
  phoneHref: null,
  email: null,
  messengerUrl: null,
  location: null,
};

export interface SocialLink {
  label: string;
  href: string;
}

/** Add confirmed social profiles here. Empty list = nothing rendered. */
export const socials: SocialLink[] = [];
