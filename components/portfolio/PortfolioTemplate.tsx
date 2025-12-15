"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Github, Linkedin, Mail, MapPin, Globe } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function PortfolioTemplate() {
    const { data } = usePortfolio();

    // Safety check just in case
    if (!data) return <div>Loading...</div>;

    const { settings, sections } = data;

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20">
            {/* Navigation Mockup inside Preview */}
            <nav className="flex items-center justify-center p-6 mb-12">
                <div className="bg-zinc-900/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-8 text-sm font-medium border border-zinc-800">
                    <div className="w-8 h-8 rounded-full bg-zinc-300 flex items-center justify-center text-black font-bold">
                        {settings.name ? settings.name.charAt(0) : "U"}
                    </div>
                    <Link href="#home" className="hover:text-zinc-300 transition-colors">Home</Link>
                    <Link href="#about" className="hover:text-zinc-300 transition-colors">About</Link>
                    <Link href="#projects" className="hover:text-zinc-300 transition-colors">Projects</Link>
                    <Link href="#experience" className="hover:text-zinc-300 transition-colors">Experience</Link>
                    <Link href="#education" className="hover:text-zinc-300 transition-colors">Education</Link>
                    <Link href="#contact" className="hover:text-zinc-300 transition-colors">Contact</Link>
                </div>
            </nav>

            <main className="container mx-auto px-6 max-w-5xl">
                {/* Hero Section */}
                {sections.hero.enabled && (
                    <section id="home" className="py-20 flex flex-col md:flex-row items-center gap-12 md:gap-20">
                        <div className="flex-shrink-0 relative">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-zinc-800 bg-zinc-900 overflow-hidden relative z-10">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={settings.profileImage}
                                    alt={settings.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Decorative circle */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-3xl -z-10 scale-110"></div>
                        </div>

                        <div className="text-center md:text-left space-y-6">
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                                Hey, I&apos;m {settings.name}
                            </h1>
                            <h2 className="text-xl md:text-2xl text-zinc-400 font-light">
                                {settings.title} • {settings.location}
                            </h2>

                            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                                {sections.hero.ctaButtons.map((btn, idx) => (
                                    <a
                                        key={idx}
                                        href={btn.url}
                                        className={cn(
                                            "px-6 py-2.5 rounded-lg transition-colors font-medium text-sm",
                                            idx === 0
                                                ? "bg-zinc-800 hover:bg-zinc-700 border border-zinc-700"
                                                : "bg-transparent hover:bg-zinc-900 border border-zinc-700"
                                        )}
                                    >
                                        {btn.text}
                                    </a>
                                ))}
                            </div>

                            <p className="text-lg text-zinc-500 max-w-xl leading-relaxed">
                                {settings.summary}
                            </p>
                        </div>
                    </section>
                )}

                {/* Skills Section */}
                {sections.about.enabled && sections.about.skills.enabled && (
                    <section id="skills" className="py-20 border-t border-zinc-900">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="w-8 h-1 bg-white rounded-full"></span>
                            {sections.about.skills.title}
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {sections.about.skills.items.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-300 text-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience Section */}
                {sections.experience.enabled && (
                    <section id="experience" className="py-20 border-t border-zinc-900">
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="w-8 h-1 bg-white rounded-full"></span>
                            {sections.experience.title}
                        </h3>
                        <div className="space-y-8">
                            {sections.experience.items.map((exp) => (
                                <div key={exp.id} className="group relative pl-8 border-l border-zinc-800 hover:border-zinc-700 transition-colors">
                                    <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-zinc-800 group-hover:bg-white transition-colors"></span>
                                    <div className="space-y-2">
                                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                                            <h4 className="text-xl font-semibold">{exp.position}</h4>
                                            <span className="text-sm text-zinc-500 font-mono">{exp.period}</span>
                                        </div>
                                        <p className="text-zinc-400">{exp.company}</p>
                                        <p className="text-zinc-500 text-sm leading-relaxed">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </main>
        </div>
    );
}
