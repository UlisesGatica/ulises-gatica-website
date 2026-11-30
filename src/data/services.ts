/**
 * Core services.
 * `summary` is short draft copy describing what each service is.
 * Replace with final copy when the Services section is written.
 */

export type ServiceIconName = 'meta' | 'google' | 'website';

export interface Service {
  slug: string;
  title: string;
  platform: string;
  summary: string;
  icon: ServiceIconName;
}

export const services: Service[] = [
  {
    slug: 'meta-ads',
    title: 'Meta Ads',
    platform: 'Facebook & Instagram',
    summary: 'Advertising campaigns on Facebook and Instagram.',
    icon: 'meta',
  },
  {
    slug: 'google-ads',
    title: 'Google Ads',
    platform: 'Google',
    summary: 'Advertising campaigns on Google.',
    icon: 'google',
  },
  {
    slug: 'website-design',
    title: 'Website Design',
    platform: 'Web',
    summary: 'Websites designed and built for your business.',
    icon: 'website',
  },
];
