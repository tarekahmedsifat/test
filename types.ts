
export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  achievements: string[];
  courses: string[];
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: 'Web' | 'AI' | 'Mobile' | 'Other';
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'Tools' | 'Soft Skills';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
  location: string;
}
