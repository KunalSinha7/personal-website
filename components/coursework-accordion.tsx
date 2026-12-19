'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { CourseItem } from '@/data/education';

export interface CourseworkAccordionProps {
  readonly csCourses: readonly CourseItem[];
  readonly otherCourses: readonly CourseItem[];
}

interface CourseSection {
  readonly value: string;
  readonly title: string;
  readonly courses: readonly CourseItem[];
}

export function CourseworkAccordion({
  csCourses,
  otherCourses,
}: CourseworkAccordionProps) {
  const sections: readonly CourseSection[] = [
    { value: 'cs', title: 'Computer Science Coursework', courses: csCourses },
    {
      value: 'other',
      title: 'Mathematics, Science & Electives',
      courses: otherCourses,
    },
  ];

  return (
    <Accordion
      type="multiple"
      defaultValue={['cs']}
      className="border-t border-white/15"
    >
      {sections.map((section) => (
        <AccordionItem key={section.value} value={section.value}>
          <AccordionTrigger>
            <span>
              {section.title}{' '}
              <span className="ml-2 font-mono text-xs font-normal text-[#d8d5ce]">
                ({section.courses.length})
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 gap-x-8 gap-y-2 text-xs sm:grid-cols-2">
              {section.courses.map((course) => (
                <div
                  key={course.code}
                  className="flex items-baseline gap-3 border-b border-white/10 py-1.5"
                >
                  <span className="w-20 shrink-0 font-mono text-[#d8d5ce]">
                    {course.code}
                  </span>
                  <span className="text-[#faf8f4]">{course.title}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
