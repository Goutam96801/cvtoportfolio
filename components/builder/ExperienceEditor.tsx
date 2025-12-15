"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Experience } from "@/types/portfolio";
import { Plus, X, ChevronDown, ChevronUp } from "lucide-react";
import Button from "../ui/Button";
import { useState } from "react";

export default function ExperienceEditor() {
    const { data, updateExperiences } = usePortfolio();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const addExperience = () => {
        const newExp: Experience = {
            id: Date.now().toString(),
            company: "",
            position: "",
            startDate: "",
            description: "",
        };
        updateExperiences([...data.experiences, newExp]);
        setExpandedId(newExp.id);
    };

    const removeExperience = (id: string) => {
        updateExperiences(data.experiences.filter((e) => e.id !== id));
    };

    const updateExperience = (id: string, field: keyof Experience, value: any) => {
        updateExperiences(
            data.experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e))
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Work Experience</h2>
                <Button onClick={addExperience} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                </Button>
            </div>

            <div className="space-y-4">
                {data.experiences.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        No work experience added yet.
                    </p>
                ) : (
                    data.experiences.map((exp) => (
                        <div key={exp.id} className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                            <div
                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 cursor-pointer"
                                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                            >
                                <h3 className="font-semibold">{exp.position || "Position"} {exp.company && `at ${exp.company}`}</h3>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeExperience(exp.id);
                                        }}
                                        className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                    {expandedId === exp.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>
                            </div>

                            {expandedId === exp.id && (
                                <div className="p-4 space-y-4 bg-white dark:bg-gray-900">
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={exp.position}
                                            onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Position"
                                        />
                                        <input
                                            type="text"
                                            value={exp.company}
                                            onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Company"
                                        />
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        <input
                                            type="month"
                                            value={exp.startDate}
                                            onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        />
                                        <input
                                            type="month"
                                            value={exp.endDate || ""}
                                            onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            disabled={exp.current}
                                        />
                                        <label className="flex items-center gap-2 px-3 py-2">
                                            <input
                                                type="checkbox"
                                                checked={exp.current || false}
                                                onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                                                className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                                            />
                                            <span className="text-sm">Current</span>
                                        </label>
                                    </div>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Job description and achievements"
                                    />
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
