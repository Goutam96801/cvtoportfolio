"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { Achievement } from "@/types/portfolio";
import { Plus, X } from "lucide-react";
import Button from "../ui/Button";

export default function AchievementsEditor() {
    const { data, updateAchievements } = usePortfolio();

    const addAchievement = () => {
        const newAchievement: Achievement = {
            id: Date.now().toString(),
            title: "",
        };
        updateAchievements([...data.achievements, newAchievement]);
    };

    const removeAchievement = (id: string) => {
        updateAchievements(data.achievements.filter((a) => a.id !== id));
    };

    const updateAchievement = (id: string, field: keyof Achievement, value: string) => {
        updateAchievements(
            data.achievements.map((a) => (a.id === id ? { ...a, [field]: value } : a))
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Achievements</h2>
                <Button onClick={addAchievement} variant="primary" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Achievement
                </Button>
            </div>

            <div className="space-y-4">
                {data.achievements.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                        No achievements added yet. Click "Add Achievement" to showcase your accomplishments.
                    </p>
                ) : (
                    data.achievements.map((achievement) => (
                        <div key={achievement.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-3">
                            <div className="flex items-start gap-3">
                                <div className="flex-1 space-y-3">
                                    <input
                                        type="text"
                                        value={achievement.title}
                                        onChange={(e) => updateAchievement(achievement.id, "title", e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Achievement title"
                                    />
                                    <textarea
                                        value={achievement.description || ""}
                                        onChange={(e) => updateAchievement(achievement.id, "description", e.target.value)}
                                        rows={2}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                        placeholder="Description (optional)"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={achievement.date || ""}
                                            onChange={(e) => updateAchievement(achievement.id, "date", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Date (e.g., 2024)"
                                        />
                                        <input
                                            type="text"
                                            value={achievement.issuer || ""}
                                            onChange={(e) => updateAchievement(achievement.id, "issuer", e.target.value)}
                                            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary-500"
                                            placeholder="Issuer (optional)"
                                        />
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeAchievement(achievement.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
