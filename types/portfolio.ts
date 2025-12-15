export interface LinkButton {
    text: string;
    url: string;
}

export interface HeroSection {
    enabled: boolean;
    ctaButtons: LinkButton[];
}

export interface SkillItem {
    enabled: boolean;
    title: string;
    items: string[];
}

export interface AboutSection {
    enabled: boolean;
    skills: SkillItem;
}

export interface ExperienceItem {
    id?: string; // Adding ID for React keys
    company: string;
    position: string;
    period: string;
    description: string;
}

export interface ExperienceSection {
    enabled: boolean;
    title: string;
    items: ExperienceItem[];
}

export interface ProjectItem {
    id?: string;
    title: string;
    description: string;
    tags: string[];
    previewUrl?: string;
    repoUrl?: string;
}

export interface ProjectsSection {
    enabled: boolean;
    title: string;
    items: ProjectItem[];
}

export interface EducationItem {
    id?: string;
    institution: string;
    degree: string;
    period: string;
}

export interface EducationSection {
    enabled: boolean;
    title: string;
    items: EducationItem[];
}

export interface AchievementItem {
    id?: string;
    title: string;
    description: string;
}

export interface AchievementsSection {
    enabled: boolean;
    title: string;
    items: AchievementItem[];
}

export interface ContactSection {
    enabled: boolean;
    title: string;
    email: string;
    phone: string;
    location: string;
}

export interface SocialItem {
    platform: string;
    url: string;
    icon: string;
}

export interface SocialSection {
    enabled: boolean;
    items: SocialItem[];
}

export interface Sections {
    hero: HeroSection;
    about: AboutSection;
    experience: ExperienceSection;
    projects: ProjectsSection;
    education: EducationSection;
    achievements: AchievementsSection;
    contact: ContactSection;
    social: SocialSection;
}

export interface PersonalSettings {
    name: string;
    title: string;
    location: string;
    summary: string;
    profileImage: string;
}

export interface NavigationItem {
    name: string;
    url: string;
}

export interface NavigationSettings {
    enabled: boolean;
    items: NavigationItem[];
}

export interface FooterSettings {
    enabled: boolean;
    copyright: string;
}

export interface PortfolioData {
    settings: PersonalSettings;
    sections: Sections;
    navigation: NavigationSettings;
    footer: FooterSettings;
}

export const defaultPortfolioData: PortfolioData = {
    settings: {
        name: "Sarah Johnson",
        title: "Full Stack Developer",
        location: "San Francisco, CA",
        summary: "Passionate full-stack developer with 5+ years of experience building scalable web applications. I love creating efficient solutions and learning new technologies to solve complex problems.",
        profileImage: "https://t4.ftcdn.net/jpg/04/31/64/75/360_F_431647519_usrbQ8Z983hTYe8zgA7t1XVc5fEtqcpa.jpg"
    },
    sections: {
        hero: {
            enabled: true,
            ctaButtons: [
                { text: "Get In Touch", url: "mailto:sarah.johnson@example.com" },
                { text: "View Resume", url: "#" }
            ]
        },
        about: {
            enabled: true,
            skills: {
                enabled: true,
                title: "Technical Skills",
                items: ["JavaScript", "TypeScript", "React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker", "Git"]
            }
        },
        experience: {
            enabled: true,
            title: "Work Experience",
            items: [
                {
                    id: "1",
                    company: "TechCorp Solutions",
                    position: "Senior Full Stack Developer",
                    period: "01/2022 - Present",
                    description: "Lead development of scalable web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality software solutions."
                },
                {
                    id: "2",
                    company: "StartupXYZ",
                    position: "Frontend Developer",
                    period: "06/2020 - 12/2021",
                    description: "Built responsive user interfaces using React and TypeScript. Worked closely with designers to implement pixel-perfect designs."
                }
            ]
        },
        projects: {
            enabled: true,
            title: "Featured Projects",
            items: [
                {
                    id: "1",
                    title: "E-Commerce Platform",
                    description: "Built a full-featured e-commerce platform with React, Node.js, and PostgreSQL.",
                    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
                    previewUrl: "https://demo-ecommerce.example.com",
                    repoUrl: "https://github.com/sarahjohnson/ecommerce-platform"
                },
                {
                    id: "2",
                    title: "Task Management App",
                    description: "Developed a collaborative task management application with real-time updates.",
                    tags: ["React", "Socket.io", "MongoDB", "Express"],
                    previewUrl: "https://taskapp-demo.example.com",
                    repoUrl: "https://github.com/sarahjohnson/task-management"
                }
            ]
        },
        education: {
            enabled: true,
            title: "Education",
            items: [
                {
                    id: "1",
                    institution: "University of California, Berkeley",
                    degree: "Bachelor of Science in Computer Science",
                    period: "09/2016 - 06/2020"
                }
            ]
        },
        achievements: {
            enabled: true,
            title: "Achievements & Certifications",
            items: [
                {
                    id: "1",
                    title: "AWS Certified Developer",
                    description: "Achieved AWS Developer Associate certification demonstrating expertise."
                }
            ]
        },
        contact: {
            enabled: true,
            title: "Contact",
            email: "sarah.johnson@example.com",
            phone: "+1 (555) 123-4567",
            location: "San Francisco, CA"
        },
        social: {
            enabled: true,
            items: [
                { platform: "linkedin", url: "https://linkedin.com/in/sarahjohnson", icon: "linkedin" }
            ]
        }
    },
    navigation: {
        enabled: true,
        items: [
            { name: "Home", url: "/" },
            { name: "About", url: "#about" },
            { name: "Projects", url: "#projects" },
            { name: "Experience", url: "#experience" },
            { name: "Education", url: "#education" },
            { name: "Contact", url: "#contact" }
        ]
    },
    footer: {
        enabled: true,
        copyright: "© 2025 Sarah Johnson. All rights reserved."
    }
};
