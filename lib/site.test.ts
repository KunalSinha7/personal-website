import { describe, expect, it } from 'vitest';
import { buildPersonJsonLd, SITE_URL } from './site';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO & Structured Data', () => {
  it('builds valid ProfilePage and Person JSON-LD for Kunal Sinha', () => {
    const data = buildPersonJsonLd();

    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('ProfilePage');
    expect(data.url).toBe(SITE_URL);
    expect(data.mainEntity['@type']).toBe('Person');
    expect(data.mainEntity.name).toBe('Kunal Sinha');
    expect(data.mainEntity.jobTitle).toBe('Team Lead, International Dealer Growth');
    expect(data.mainEntity.worksFor.name).toBe('CarGurus');
    expect(data.mainEntity.alumniOf.name).toBe('Purdue University');
    expect(data.mainEntity.sameAs).toContain('https://github.com/KunalSinha7/');
    expect(data.mainEntity.sameAs).toContain('https://www.linkedin.com/in/kunalsinha98/');
  });

  it('generates sitemap entries for /, /work, and /education', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toEqual([
      'https://kunal.app',
      'https://kunal.app/work',
      'https://kunal.app/education',
    ]);
  });

  it('generates robots.txt rules allowing crawling and referencing sitemap.xml', () => {
    const config = robots();
    expect(config.sitemap).toBe('https://kunal.app/sitemap.xml');
    expect(config.rules).toEqual({
      userAgent: '*',
      allow: '/',
    });
  });
});
