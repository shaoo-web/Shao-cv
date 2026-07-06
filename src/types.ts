export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  duration: string;
  bullets: string[];
  tags: string[];
}

export interface CourseTraining {
  id: string;
  title: string;
  institution: string;
  duration: string;
  bullets?: string[];
  location?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  bullets?: string[];
}

export interface Skill {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Basic';
  category: 'Marketing' | 'Sales' | 'Communication' | 'Other';
}

export interface Language {
  name: string;
  level: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  timestamp: string;
}
