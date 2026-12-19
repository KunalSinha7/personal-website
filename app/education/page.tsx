import type { Metadata } from 'next';
import { CourseworkAccordion } from '@/components/coursework-accordion';
import { CS_COURSES, EDUCATION_INFO, OTHER_COURSES } from '@/data/education';

export const metadata: Metadata = {
  title: 'Education',
  description: 'Purdue University Computer Science degree, campus involvement, and coursework.',
  alternates: {
    canonical: '/education',
  },
};

export default function EducationPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-6 py-10">
      <div className="grid grid-cols-1 items-end gap-4 border-b border-white/20 pb-5 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="font-mono text-xs text-[#d8d5ce]">INDEX / 03</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            Education
          </h1>
          <p className="mt-1 text-sm text-[#e6e3dc]">
            {EDUCATION_INFO.university} — {EDUCATION_INFO.degree} ({EDUCATION_INFO.concentrations})
          </p>
        </div>

        <p className="font-mono text-xs text-[#d8d5ce] md:col-span-4 md:text-right">
          {EDUCATION_INFO.graduation} · {EDUCATION_INFO.location}
        </p>
      </div>

      <section className="grid grid-cols-1 items-start gap-4 md:grid-cols-12">
        <h2 className="font-mono text-xs font-normal uppercase tracking-wider text-[#d8d5ce] md:col-span-3">
          Campus Life
        </h2>
        <p className="text-sm leading-relaxed text-[#e6e3dc] md:col-span-9">
          At Purdue, I served as President of{' '}
          <a
            href={EDUCATION_INFO.purdueHackersUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-white/40 pb-0.5 text-white no-underline transition-colors hover:border-white"
          >
            Purdue Hackers
          </a>
          , explored bioengineering innovations within IEEE, watched basketball games at Mackey
          Arena, and spent time exploring the different cultures around campus.
        </p>
      </section>

      <CourseworkAccordion csCourses={CS_COURSES} otherCourses={OTHER_COURSES} />
    </div>
  );
}
