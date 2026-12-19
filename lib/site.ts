export const SITE_URL = 'https://kunal.app';
export const SITE_NAME = 'Kunal Sinha';
export const SITE_DESCRIPTION =
  'Personal website of Kunal Sinha — software developer, tech enthusiast, and team lead at CarGurus in Boston.';

export const SOCIAL_PROFILE_URLS = [
  'https://github.com/KunalSinha7/',
  'https://www.linkedin.com/in/kunalsinha98/',
  'https://twitter.com/sinhaRMA',
] as const;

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
