import { describe, expect, it } from 'vitest';
import { CS_COURSES, EDUCATION_INFO, OTHER_COURSES } from '@/data/education';
import { WORK_EXPERIENCE } from '@/data/work';
import { RESUME_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '@/lib/site';
import { dynamic, GET } from './route';

describe('GET /llms.txt', () => {
  it('is configured as a statically generated route handler', () => {
    expect(dynamic).toBe('force-static');
  });

  it('returns plain-text UTF-8 markdown following the llms.txt structure', async () => {
    const response = GET();
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe('text/plain; charset=utf-8');
    expect(body.startsWith(`# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n`)).toBe(true);
    expect(body).toContain('## Pages');
    expect(body).toContain(`- [Home](${SITE_URL})`);
    expect(body).toContain(`- [Work Experience](${SITE_URL}/work)`);
    expect(body).toContain(`- [Education](${SITE_URL}/education)`);
    expect(body).toContain(`- [Resume](${RESUME_URL})`);
  });

  it('includes all work experience companies, roles, bullets, and awards dynamically', async () => {
    const body = await GET().text();

    expect(body).toContain('## Work Experience');
    for (const company of WORK_EXPERIENCE) {
      expect(body).toContain(`### ${company.company}`);
      expect(body).toContain(company.location);
      expect(body).toContain(company.tenure);
      for (const role of company.roles) {
        expect(body).toContain(role.title);
        expect(body).toContain(role.dates);
        for (const bullet of role.bullets) {
          expect(body).toContain(bullet);
        }
        if (role.award) {
          expect(body).toContain(role.award.title);
          expect(body).toContain(role.award.detail);
        }
      }
    }
  });

  it('includes education details, Purdue Hackers, coursework, and social links', async () => {
    const body = await GET().text();

    expect(body).toContain('## Education');
    expect(body).toContain(EDUCATION_INFO.university);
    expect(body).toContain(EDUCATION_INFO.degree);
    expect(body).toContain(EDUCATION_INFO.concentrations);
    expect(body).toContain(EDUCATION_INFO.purdueHackersUrl);

    for (const course of [...CS_COURSES, ...OTHER_COURSES]) {
      expect(body).toContain(`${course.code}: ${course.title}`);
    }

    expect(body).toContain('## Links');
    for (const profile of SOCIAL_PROFILES) {
      expect(body).toContain(`- [${profile.name}](${profile.href})`);
    }
  });
});
