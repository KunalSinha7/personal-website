export interface CourseItem {
  readonly code: string;
  readonly title: string;
}

export interface EducationInfo {
  readonly university: string;
  readonly degree: string;
  readonly concentrations: string;
  readonly graduation: string;
  readonly location: string;
  readonly purdueHackersUrl: string;
}

export const EDUCATION_INFO: EducationInfo = {
  university: 'Purdue University',
  degree: 'B.S. in Computer Science',
  concentrations: 'Software Development & Database/Information Systems',
  graduation: 'CLASS OF MAY 2020',
  location: 'WEST LAFAYETTE, IN',
  purdueHackersUrl: 'https://purduehackers.com',
};

export const CS_COURSES: readonly CourseItem[] = [
  { code: 'CS 18000', title: 'Problem Solving and Object-Oriented Programming' },
  { code: 'CS 18200', title: 'Foundations of Computer Science' },
  { code: 'CS 24000', title: 'Programming in C' },
  { code: 'CS 25000', title: 'Computer Architecture' },
  { code: 'CS 25100', title: 'Data Structures and Algorithms' },
  { code: 'CS 25200', title: 'Systems Programming' },
  { code: 'CS 30700', title: 'Software Engineering' },
  { code: 'CS 34800', title: 'Information Systems' },
  { code: 'CS 35400', title: 'Operating Systems' },
  { code: 'CS 35500', title: 'Introduction to Cryptography' },
  { code: 'CS 37300', title: 'Data Mining and Machine Learning' },
  { code: 'CS 38100', title: 'Introduction to the Analysis of Algorithms' },
  { code: 'CS 40700', title: 'Software Engineering Senior Project' },
  { code: 'CS 40800', title: 'Software Testing' },
  { code: 'CS 44800', title: 'Introduction to Relational Database Systems' },
  { code: 'CS 47100', title: 'Artificial Intelligence' },
  { code: 'CS 49000', title: 'Computational Genomics' },
];

export const OTHER_COURSES: readonly CourseItem[] = [
  { code: 'BIOL 11000', title: 'Fundamentals of Biology I' },
  { code: 'BIOL 11100', title: 'Fundamentals of Biology II' },
  { code: 'COM 11400', title: 'Fundamentals of Speech' },
  { code: 'EAPS 37500', title: 'Fossil Fuels, Energy, and Society' },
  { code: 'ECON 25100', title: 'Microeconomics' },
  { code: 'ENGL 10600', title: 'First Year Composition' },
  { code: 'ENGL 42100', title: 'Technical Writing' },
  { code: 'ENTR 20000', title: 'Introduction to Entrepreneurship and Innovation' },
  { code: 'MA 16200', title: 'Plane Analytic Geometry and Calculus II' },
  { code: 'MA 26100', title: 'Multivariate Calculus' },
  { code: 'MA 26500', title: 'Linear Algebra' },
  { code: 'PHIL 11000', title: 'Big Questions: Introduction to Philosophy' },
  { code: 'SOC 10000', title: 'Introduction to Sociology' },
  { code: 'STAT 41600', title: 'Probability' },
  { code: 'STAT 51100', title: 'Statistical Methods' },
];
