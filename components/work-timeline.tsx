'use client';

import { Award } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
} from '@/components/ui/timeline';
import type { WorkCompany, WorkGroup } from '@/data/work';

type FilterTab = 'all' | WorkGroup;

export interface WorkTimelineProps {
  readonly companies: readonly WorkCompany[];
}

function CompanyTimelineList({ companies }: { readonly companies: readonly WorkCompany[] }) {
  return (
    <div className="divide-y divide-white/15 border-b border-white/15">
      {companies.map((company) => (
        <section
          key={company.id}
          className="grid grid-cols-1 gap-6 py-7 md:grid-cols-12"
        >
          <div className="md:col-span-3">
            <h2 className="text-base font-semibold text-white">{company.company}</h2>
            <p className="mt-1 font-mono text-xs text-[#e6e3dc]">{company.tenure}</p>
            <p className="font-mono text-xs text-[#c8c4bc]">{company.location}</p>
          </div>

          <Timeline className="md:col-span-9">
            <TimelineConnector />
            {company.roles.map((role) => (
              <TimelineItem key={role.id}>
                <TimelineDot active={role.current} />
                <TimelineContent>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{role.title}</h3>
                    <span className="font-mono text-xs text-[#d8d5ce]">{role.dates}</span>
                  </div>

                  <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#e6e3dc] marker:text-[#c8c4bc]">
                    {role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {role.award ? (
                    <div className="mt-3 flex items-start gap-3 border border-white/25 bg-white/[0.07] px-4 py-3">
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ebd39c]"
                        aria-hidden="true"
                      />
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ebd39c]">
                            Recognition
                          </span>
                          <span className="text-xs font-semibold text-white">
                            {role.award.title}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#e6e3dc]">
                          {role.award.detail}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </section>
      ))}
    </div>
  );
}

const FILTER_TABS: readonly { readonly value: FilterTab; readonly label: string }[] = [
  { value: 'all', label: 'ALL' },
  { value: 'cargurus', label: 'CARGURUS' },
  { value: 'internships', label: 'INTERNSHIPS' },
];

export function WorkTimeline({ companies }: WorkTimelineProps) {
  return (
    <Tabs defaultValue="all" className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/20 pb-4">
        <div>
          <p className="font-mono text-xs text-[#d8d5ce]">INDEX / 02</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            Work Experience
          </h1>
        </div>

        <TabsList aria-label="Filter work experience">
          {FILTER_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {FILTER_TABS.map((tab) => {
        const filtered =
          tab.value === 'all'
            ? companies
            : companies.filter((company) => company.group === tab.value);

        return (
          <TabsContent key={tab.value} value={tab.value}>
            <CompanyTimelineList companies={filtered} />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
