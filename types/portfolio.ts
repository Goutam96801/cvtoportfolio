export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  profileImage?: string;
  location?: string;
}

export interface Skill {
  id: string;
  name: string;
  category?: string;
  level?: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  startDate?: string;
  endDate?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string;
  responsibilities?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  gpa?: string;
  achievements?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
  date?: string;
  issuer?: string;
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
}

export interface PortfolioSettings {
  sectionsVisibility: {
    personalInfo: boolean;
    skills: boolean;
    projects: boolean;
    experience: boolean;
    education: boolean;
    achievements: boolean;
    contact: boolean;
  };
  theme: "light" | "dark";
  primaryColor?: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  achievements: Achievement[];
  contact: ContactInfo;
  settings: PortfolioSettings;
}

export const defaultPortfolioData: PortfolioData = {
  personalInfo: {
    name: "",
    title: "",
    bio: "",
  },
  skills: [],
  projects: [],
  experiences: [],
  education: [],
  achievements: [],
  contact: {},
  settings: {
    sectionsVisibility: {
      personalInfo: true,
      skills: true,
      projects: true,
      experience: true,
      education: true,
      achievements: true,
      contact: true,
    },
    theme: "light",
  },
};
