import type { Metadata } from 'next';
import { WorkTimeline } from '@/components/work-timeline';
import { WORK_EXPERIENCE } from '@/data/work';

export const metadata: Metadata = {
  title: 'Work Experience',
  description: 'Career timeline and engineering experience of Kunal Sinha.',
  alternates: {
    canonical: '/work',
  },
};

export default function WorkPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <WorkTimeline companies={WORK_EXPERIENCE} />
    </div>
  );
}
