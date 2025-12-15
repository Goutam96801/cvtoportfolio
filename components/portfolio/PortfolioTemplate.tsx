"use client";

import { PortfolioData } from "@/types/portfolio";
import { Mail, Phone, Linkedin, Github, Twitter, Globe, MapPin, ExternalLink } from "lucide-react";

interface PortfolioTemplateProps {
    data: PortfolioData;
}

export default function PortfolioTemplate({ data }: PortfolioTemplateProps) {
    const { personalInfo, skills, projects, experiences, education, achievements, contact, settings } = data;

    return (
        <div className={`min-h-screen ${settings.theme === "dark" ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"}`}>
            <div className="max-w-5xl mx-auto p-8">
                {/* Personal Info Section */}
                {settings.sectionsVisibility.personalInfo && (
                    <section className="mb-16 text-center">
                        {personalInfo.profileImage && (
                            <img
                                src={personalInfo.profileImage}
                                alt={personalInfo.name}
                                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-primary-500"
                            />
                        )}
                        <h1 className="text-5xl font-bold mb-2">{personalInfo.name || "Your Name"}</h1>
                        <p className="text-2xl text-primary-600 dark:text-primary-400 mb-4">{personalInfo.title || "Your Title"}</p>
                        {personalInfo.location && (
                            <p className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                                <MapPin className="w-4 h-4" />
                                {personalInfo.location}
                            </p>
                        )}
                        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            {personalInfo.bio || "Your bio goes here..."}
                        </p>
                    </section>
                )}

                {/* Contact Section */}
                {settings.sectionsVisibility.contact && (
                    <section className="mb-16">
                        <div className="flex flex-wrap justify-center gap-6">
                            {contact.email && (
                                <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Mail className="w-5 h-5" />
                                    <span>{contact.email}</span>
                                </a>
                            )}
                            {contact.phone && (
                                <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Phone className="w-5 h-5" />
                                    <span>{contact.phone}</span>
                                </a>
                            )}
                            {contact.linkedin && (
                                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                    <span>LinkedIn</span>
                                </a>
                            )}
                            {contact.github && (
                                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Github className="w-5 h-5" />
                                    <span>GitHub</span>
                                </a>
                            )}
                            {contact.twitter && (
                                <a href={contact.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Twitter className="w-5 h-5" />
                                    <span>Twitter</span>
                                </a>
                            )}
                            {contact.website && (
                                <a href={contact.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                                    <Globe className="w-5 h-5" />
                                    <span>Website</span>
                                </a>
                            )}
                        </div>
                    </section>
                )}

                {/* Skills Section */}
                {settings.sectionsVisibility.skills && skills.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary-500 pb-2">Skills</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <span
                                    key={skill.id}
                                    className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-900 dark:text-primary-100 rounded-full font-medium"
                                >
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects Section */}
                {settings.sectionsVisibility.projects && projects.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary-500 pb-2">Projects</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {projects.map((project) => (
                                <div key={project.id} className="border border-gray-300 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
                                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                                    {project.techStack.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.techStack.map((tech, idx) => (
                                                <span key={idx} className="text-sm px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex gap-4">
                                        {project.liveUrl && (
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline">
                                                <ExternalLink className="w-4 h-4" />
                                                Live
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline">
                                                <Github className="w-4 h-4" />
                                                Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience Section */}
                {settings.sectionsVisibility.experience && experiences.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary-500 pb-2">Work Experience</h2>
                        <div className="space-y-6">
                            {experiences.map((exp) => (
                                <div key={exp.id} className="border-l-4 border-primary-500 pl-6">
                                    <h3 className="text-xl font-bold">{exp.position}</h3>
                                    <p className="text-lg text-primary-600 dark:text-primary-400">{exp.company}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                        {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                                    </p>
                                    <p className="text-gray-700 dark:text-gray-300">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education Section */}
                {settings.sectionsVisibility.education && education.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary-500 pb-2">Education</h2>
                        <div className="space-y-6">
                            {education.map((edu) => (
                                <div key={edu.id} className="border-l-4 border-primary-500 pl-6">
                                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                                    <p className="text-lg text-primary-600 dark:text-primary-400">{edu.institution}</p>
                                    {edu.field && <p className="text-gray-700 dark:text-gray-300">{edu.field}</p>}
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {edu.startDate} - {edu.current ? "Present" : edu.endDate}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Achievements Section */}
                {settings.sectionsVisibility.achievements && achievements.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary-500 pb-2">Achievements</h2>
                        <ul className="space-y-3">
                            {achievements.map((achievement) => (
                                <li key={achievement.id} className="flex items-start gap-3">
                                    <span className="text-primary-500 mt-1">•</span>
                                    <div>
                                        <h3 className="font-semibold">{achievement.title}</h3>
                                        {achievement.description && <p className="text-gray-600 dark:text-gray-400">{achievement.description}</p>}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
}
