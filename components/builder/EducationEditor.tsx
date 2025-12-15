"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Education } from "@/types/portfolio";
import { Plus, X, ChevronDown, ChevronUp } from "lucide-react";
import Button from "../ui/Button";
import { useState } from "react";

export default function EducationEditor() {
    const { data, updateEducation } = usePortfolio();
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const addEducation = () => {
        const newEdu: Education = {
            id: Date.now().toString(),
            institution: "",
            degree: "",
            startDate: "",
        };
        updateEducation([...data.education, newEdu]);
        setExpandedId(newEdu.id);
    };

    const removeEducation = (id: string) => {
        updateEducation(data.education.filter((e) => e.id !== id));
    };

    const updateEdu = (id: string, field: keyof Education, value: any) => {
        updateEducation(
            data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e))
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Education</h2>
                <Button onClick={addEducation} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                </Button>
            </div>

            <div className="space-y-4">
                {data.education.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        No education added yet.
                    </p>
                ) : (
                    data.education.map((edu) => (
                        <div key={edu.id} className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                            <div
                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 cursor-pointer"
                                onClick={() => setExpandedId(expandedId === edu.id ? null : edu.id)}
                            >
                                <h3 className="font-semibold">{edu.degree || "Degree"} {edu.institution && `- ${edu.institution}`}</h3>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeEducation(edu.id);
                                        }}
                                        className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                    {expandedId === edu.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>
                            </div>

                            {expandedId === edu.id && (
                                <div className="p-4 space-y-4 bg-white dark:bg-gray-900">
                                    <input
                                        type="text"
                                        value={edu.institution}
                                        onChange={(e) => updateEdu(edu.id, "institution", e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Institution name"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={edu.degree}
                                            onChange={(e) => updateEdu(edu.id, "degree", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Degree"
                                        />
                                        <input
                                            type="text"
                                            value={edu.field || ""}
                                            onChange={(e) => updateEdu(edu.id, "field", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Field of study"
                                        />
                                    </div>
                                    <div className="grid grid-cols-3 gap-3">
                                        <input
                                            type="month"
                                            value={edu.startDate}
                                            onChange={(e) => updateEdu(edu.id, "startDate", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        />
                                        <input
                                            type="month"
                                            value={edu.endDate || ""}
                                            onChange={(e) => updateEdu(edu.id, "endDate", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            disabled={edu.current}
                                        />
                                        <label className="flex items-center gap-2 px-3 py-2">
                                            <input
                                                type="checkbox"
                                                checked={edu.current || false}
                                                onChange={(e) => updateEdu(edu.id, "current", e.target.checked)}
                                                className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                                            />
                                            <span className="text-sm">Current</span>
                                        </label>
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
