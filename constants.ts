
import { Education, Project, Skill, Experience } from './types';

export const PERSONAL_INFO = {
  name: 'Alex Rivera',
  tagline: 'Full Stack Engineer & AI Enthusiast',
  bio: 'Passionate developer focused on building scalable web applications and exploring the frontiers of artificial intelligence. Based in San Francisco, I love turning complex problems into elegant solutions.',
  email: 'alex.rivera@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  profilePhoto: 'https://picsum.photos/seed/alex/400/400'
};

export const EDUCATIONS: Education[] = [
  {
    id: '1',
    institution: 'Stanford University',
    degree: 'M.S. in Computer Science',
    period: '2021 - 2023',
    gpa: '3.9/4.0',
    achievements: ['Outstanding Thesis Award', 'Teaching Assistant for AI Ethics'],
    courses: ['Machine Learning', 'Distributed Systems', 'Cloud Computing'],
  },
  {
    id: '2',
    institution: 'UC Berkeley',
    degree: 'B.S. in Software Engineering',
    period: '2017 - 2021',
    gpa: '3.8/4.0',
    achievements: ['Dean\'s List (4 Years)', 'President of Coding Club'],
    courses: ['Algorithms', 'Data Structures', 'Operating Systems'],
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'NeuralVision AI',
    description: 'A real-time object detection system using TensorFlow and React.',
    techStack: ['React', 'TensorFlow.js', 'Tailwind CSS'],
    category: 'AI',
    imageUrl: 'https://picsum.photos/seed/ai/600/400',
    githubUrl: 'https://github.com',
  },
  {
    id: '2',
    title: 'EcoTrack Dashboard',
    description: 'Supply chain sustainability monitoring platform for enterprises.',
    techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'D3.js'],
    category: 'Web',
    imageUrl: 'https://picsum.photos/seed/eco/600/400',
    demoUrl: 'https://demo.com',
  },
  {
    id: '3',
    title: 'Pulse Health App',
    description: 'Cross-platform mobile application for mental health tracking.',
    techStack: ['React Native', 'Firebase', 'Redux'],
    category: 'Mobile',
    imageUrl: 'https://picsum.photos/seed/health/600/400',
  }
];

export const SKILLS: Skill[] = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Next.js', level: 85, category: 'Frontend' },
  { name: 'Node.js', level: 88, category: 'Backend' },
  { name: 'Python', level: 82, category: 'Backend' },
  { name: 'Docker', level: 75, category: 'Tools' },
  { name: 'AWS', level: 70, category: 'Tools' },
  { name: 'Problem Solving', level: 95, category: 'Soft Skills' },
  { name: 'Leadership', level: 80, category: 'Soft Skills' },
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    role: 'Senior Software Engineer',
    company: 'TechFlow Systems',
    period: '2023 - Present',
    location: 'Remote',
    responsibilities: [
      'Architected a microservices architecture that scaled to 1M+ users.',
      'Led a team of 5 developers in redesigning the core product UI.',
      'Reduced cloud infrastructure costs by 25% through optimization.'
    ],
  },
  {
    id: '2',
    role: 'Full Stack Developer Intern',
    company: 'Innovate AI',
    period: '2022 - 2023',
    location: 'San Francisco, CA',
    responsibilities: [
      'Developed and deployed automated testing suites.',
      'Assisted in the development of generative AI features.',
      'Collaborated with designers to ensure high-fidelity UI implementation.'
    ],
  }
];
