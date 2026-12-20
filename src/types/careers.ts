export interface CareerPhilosophyTheme {
  index: string;
  title: string;
  description: string;
}

export interface CareerCulturePrinciple {
  title: string;
  description: string;
}

export interface CareerDomain {
  id: string;
  title: string;
  description: string;
  capabilities: readonly string[];
  image: string;
  imageAlt: string;
  inquiryParam: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Internship' | 'Contract';
  experience: string;
  description: string;
  deadline?: string;
  applicationHref: string;
}
