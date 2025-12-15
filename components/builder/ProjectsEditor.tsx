"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Project } from "@/types/portfolio";
import { Plus, X, ChevronDown, ChevronUp } from "lucide-react";
import Button from "../ui/Button";
import { useState } from "react";

export default function ProjectsEditor() {
    const { data, updateProjects } = usePortfolio();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const addProject = () => {
        const newProject: Project = {
            id: Date.now().toString(),
            title: "",
            description: "",
            techStack: [],
        };
        updateProjects([...data.projects, newProject]);
        setExpandedId(newProject.id);
    };

    const removeProject = (id: string) => {
        updateProjects(data.projects.filter((p) => p.id !== id));
    };

    const updateProject = (id: string, field: keyof Project, value: any) => {
        updateProjects(
            data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p))
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Projects</h2>
                <Button onClick={addProject} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                </Button>
            </div>

            <div className="space-y-4">
                {data.projects.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        No projects added yet. Click "Add Project" to showcase your work.
                    </p>
                ) : (
                    data.projects.map((project) => (
                        <div key={project.id} className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                            <div
                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 cursor-pointer"
                                onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                            >
                                <h3 className="font-semibold">{project.title || "Untitled Project"}</h3>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeProject(project.id);
                                        }}
                                        className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                    {expandedId === project.id ? (
                                        <ChevronUp className="w-5 h-5" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5" />
                                    )}
                                </div>
                            </div>

                            {expandedId === project.id && (
                                <div className="p-4 space-y-4 bg-white dark:bg-gray-900">
                                    <input
                                        type="text"
                                        value={project.title}
                                        onChange={(e) => updateProject(project.id, "title", e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Project title"
                                    />
                                    <textarea
                                        value={project.description}
                                        onChange={(e) => updateProject(project.id, "description", e.target.value)}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Project description"
                                    />
                                    <input
                                        type="text"
                                        value={project.techStack.join(", ")}
                                        onChange={(e) => updateProject(project.id, "techStack", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Tech stack (comma separated: React, Node.js, MongoDB)"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="url"
                                            value={project.liveUrl || ""}
                                            onChange={(e) => updateProject(project.id, "liveUrl", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Live URL"
                                        />
                                        <input
                                            type="url"
                                            value={project.githubUrl || ""}
                                            onChange={(e) => updateProject(project.id, "githubUrl", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="GitHub URL"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
