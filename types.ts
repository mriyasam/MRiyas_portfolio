
export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  description: string;
  isCert?: boolean;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  outcomes: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  type: string;
  duration: string;
  value: string;
  scope: string[];
  responsibilities: string[];
  impact: string[];
}

export interface Competency {
  title: string;
  icon: string;
}
