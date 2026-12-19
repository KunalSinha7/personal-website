import { CS_COURSES, EDUCATION_INFO, OTHER_COURSES, type CourseItem } from '@/data/education';
import { WORK_EXPERIENCE, type WorkCompany, type WorkRole } from '@/data/work';
import { RESUME_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '@/lib/site';

function formatWorkRole(role: WorkRole): string {
  const lines = [`#### ${role.title} (${role.dates})`, ...role.bullets.map((bullet) => `- ${bullet}`)];

  if (role.award) {
    lines.push(`- Recognition: ${role.award.title} — ${role.award.detail}`);
  }

  return lines.join('\n');
}

function formatWorkCompany(company: WorkCompany): string {
  const header = `### ${company.company} — ${company.location} (${company.tenure})`;
  const roles = company.roles.map(formatWorkRole).join('\n\n');
  return `${header}\n\n${roles}`;
}

function formatCourseList(courses: readonly CourseItem[]): string {
  return courses.map((course) => `- ${course.code}: ${course.title}`).join('\n');
}

export function buildLlmsTxt(): string {
  const sections = [
    `# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}`,
    [
      '## Pages',
      `- [Home](${SITE_URL}): Overview, current role at CarGurus in Boston, and personal photography.`,
      `- [Work Experience](${SITE_URL}/work): Full career timeline across CarGurus and software engineering internships.`,
      `- [Education](${SITE_URL}/education): Purdue University Computer Science degree, campus involvement, and coursework.`,
      `- [Resume](${RESUME_URL}): Printable resume PDF.`,
    ].join('\n'),
    ['## Work Experience', ...WORK_EXPERIENCE.map(formatWorkCompany)].join('\n\n'),
    [
      '## Education',
      `### ${EDUCATION_INFO.university} — ${EDUCATION_INFO.degree}`,
      `- Concentrations: ${EDUCATION_INFO.concentrations}`,
      `- Graduation: ${EDUCATION_INFO.graduation}`,
      `- Location: ${EDUCATION_INFO.location}`,
      `- Campus Involvement: President of [Purdue Hackers](${EDUCATION_INFO.purdueHackersUrl}) and member of IEEE.`,
      '',
      '### Computer Science Coursework',
      formatCourseList(CS_COURSES),
      '',
      '### Other Coursework',
      formatCourseList(OTHER_COURSES),
    ].join('\n'),
    [
      '## Links',
      ...SOCIAL_PROFILES.map((profile) => `- [${profile.name}](${profile.href})`),
      `- [Resume](${RESUME_URL})`,
    ].join('\n'),
  ];

  return `${sections.join('\n\n')}\n`;
}
