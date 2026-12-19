export interface SocialProfile {
  readonly name: 'GitHub' | 'LinkedIn' | 'Twitter';
  readonly href: string;
}

export const SITE_URL = 'https://kunal.app';
export const SITE_NAME = 'Kunal Sinha';
export const SITE_DESCRIPTION =
  'Personal website of Kunal Sinha — software developer, tech enthusiast, and team lead at CarGurus in Boston.';

export const RESUME_URL = 'https://drive.google.com/open?id=1Ug2UJG2EeNNkOuP84khJy2Krdp5IG_hv';

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  { name: 'GitHub', href: 'https://github.com/KunalSinha7/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kunalsinha98/' },
  { name: 'Twitter', href: 'https://twitter.com/sinhaRMA' },
];

export const SOCIAL_PROFILE_URLS = SOCIAL_PROFILES.map((profile) => profile.href);

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    mainEntity: {
      '@type': 'Person',
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/images/photos/solo-granada.webp`,
      jobTitle: 'Team Lead, International Dealer Growth',
      worksFor: {
        '@type': 'Organization',
        name: 'CarGurus',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Purdue University',
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Boston, MA',
      },
      sameAs: [...SOCIAL_PROFILE_URLS],
    },
  };
}
