"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Skill } from "@/types/portfolio";
import { Plus, X } from "lucide-react";
import Button from "../ui/Button";

export default function SkillsEditor() {
    const { data, updateSkills } = usePortfolio();

    const addSkill = () => {
        const newSkill: Skill = {
            id: Date.now().toString(),
            name: "",
            category: "",
        };
        updateSkills([...data.skills, newSkill]);
    };

    const removeSkill = (id: string) => {
        updateSkills(data.skills.filter((s) => s.id !== id));
    };

    const updateSkill = (id: string, field: keyof Skill, value: string) => {
        updateSkills(
            data.skills.map((s) => (s.id === id ? { ...s, [field]: value } : s))
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Skills</h2>
                <Button onClick={addSkill} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Skill
                </Button>
            </div>

            <div className="space-y-4">
                {data.skills.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        No skills added yet. Click "Add Skill" to get started.
                    </p>
                ) : (
                    data.skills.map((skill) => (
                        <div key={skill.id} className="flex gap-3 items-start p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex-1 grid grid-cols-2 gap-3">
                                <input
                                    type="text"
                                    value={skill.name}
                                    onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    placeholder="Skill name (e.g., React)"
                                />
                                <input
                                    type="text"
                                    value={skill.category || ""}
                                    onChange={(e) => updateSkill(skill.id, "category", e.target.value)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    placeholder="Category (e.g., Frontend)"
                                />
                            </div>
                            <button
                                onClick={() => removeSkill(skill.id)}
                                className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
