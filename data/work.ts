export interface WorkAward {
  readonly title: string;
  readonly detail: string;
}

export interface WorkRole {
  readonly id: string;
  readonly title: string;
  readonly dates: string;
  readonly current?: boolean;
  readonly bullets: readonly string[];
  readonly award?: WorkAward;
}

export type WorkGroup = 'cargurus' | 'internships';

export interface WorkCompany {
  readonly id: string;
  readonly company: string;
  readonly location: string;
  readonly tenure: string;
  readonly group: WorkGroup;
  readonly roles: readonly WorkRole[];
}

export const WORK_EXPERIENCE: readonly WorkCompany[] = [
  {
    id: 'cargurus',
    company: 'CarGurus',
    location: 'Boston, MA',
    tenure: '2020 — Present',
    group: 'cargurus',
    roles: [
      {
        id: 'cargurus-team-lead',
        title: 'Team Lead, International Dealer Growth',
        dates: 'Jun 2025 — Present',
        current: true,
        bullets: [
          'Leading a full stack team of 8 engineers consisting of engineers from Prinicpal/Staff level to Entry level',
          'Pioneered the development of the first Dealer facing Agentic application for performance metrics at CarGurus.',
          'Led the development of dealer facing email modernization through adoption of AWS SES and React Email',
          'Led optimization of the Canada Digital Deal Funnel to improve lead quality and conversion metrics.',
          'Organized and architected Group Level Dealer Data Reports through to engineering completion.',
        ],
      },
      {
        id: 'cargurus-senior-swe',
        title: 'Senior Software Engineer, International',
        dates: 'Apr 2024 — Jun 2025',
        bullets: [
          'Designed and coordinated expansion of the CarGurus international financing product in Canada with new features.',
          'Led efforts to standardize API documentation and worked on improving testing stability across teams.',
        ],
        award: {
          title: 'CarGurus "We are collaborative" Award',
          detail:
            'Recognized for leading cross-team collaboration across projects and running the deployment assistance group.',
        },
      },
      {
        id: 'cargurus-swe',
        title: 'Software Engineer, International',
        dates: 'Mar 2022 — Apr 2024',
        bullets: [
          'Developed greenfield wholesale experience for CarGurus international consumers to sell their cars to dealers (CarGurus Sell My Car Experience).',
          'Led cross-functional daily deployment assistance team (PushGurus) for monolithic services using Concourse, Rundeck, and related CI tooling.',
        ],
      },
      {
        id: 'cargurus-associate-swe',
        title: 'Associate Software Engineer, International',
        dates: 'Aug 2020 — Mar 2022',
        bullets: [
          'Focused on improvement of Core Web Vitals on high-traffic consumer pages in Canada and the UK to improve SEO.',
          'Modernized CarGurus research pages through integration of a new CMS system and decomposition into a microservice architecture.',
          'Unit testing, general maintenance of consumer products, and bug fixing.',
        ],
      },
    ],
  },
  {
    id: 'cerner',
    company: 'Cerner Corporation',
    location: 'Kansas City, MO',
    tenure: 'Summer 2019',
    group: 'internships',
    roles: [
      {
        id: 'cerner-intern',
        title: 'Software Intern',
        dates: 'Summer 2019',
        bullets: [
          "Developed web application for auditing and analyzing the performance of Cerner's Discern system used both internally and by clients.",
          'Designed frontend UI and developed components and services using JavaScript, HTML, CSS, and an internal Mithril.js framework.',
          'Collaborated with lead engineer and product manager to retrieve client data using Cerner Command Language (CCL).',
          'Implemented automated testing and deployment processes while migrating code repositories from SVN to Git.',
        ],
      },
    ],
  },
  {
    id: 'ihie',
    company: 'Indiana Health Information Exchange',
    location: 'Indianapolis, IN',
    tenure: 'Summer 2018',
    group: 'internships',
    roles: [
      {
        id: 'ihie-intern',
        title: 'Solutions Engineering Intern',
        dates: 'Summer 2018',
        bullets: [
          'Designed and automated a new unit testing suite during the Jenkins build process using Java, JUnit, SQL, Jenkins, and Maven.',
          'Modified existing test cases to work cleanly with the new automated unit testing workflow.',
        ],
      },
    ],
  },
  {
    id: 'jnj',
    company: 'Johnson & Johnson Vision Care',
    location: 'Jacksonville, FL',
    tenure: 'Summer 2017',
    group: 'internships',
    roles: [
      {
        id: 'jnj-intern',
        title: 'Intern — Research & Development',
        dates: 'Summer 2017',
        bullets: [
          'Worked within Research and Development on Tear Surface Interferometry.',
          'Used MATLAB to develop a user interface for internal engineering tools.',
          'Sorted and processed experimental data using Minitab for a 2018 product launch.',
          'Worked in the Materials Science Laboratory to fabricate new contact lenses.',
        ],
      },
    ],
  },
];
