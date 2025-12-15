"use client";

import { usePortfolio } from "@/context/PortfolioContext";

export default function SettingsPanel() {
    const { data, updateSettings } = usePortfolio();

    const toggleSectionVisibility = (section: keyof typeof data.settings.sectionsVisibility) => {
        updateSettings({
            sectionsVisibility: {
                ...data.settings.sectionsVisibility,
                [section]: !data.settings.sectionsVisibility[section],
            },
        });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Settings</h2>

            <div>
                <h3 className="text-lg font-semibold mb-4">Section Visibility</h3>
                <div className="space-y-3">
                    {Object.entries(data.settings.sectionsVisibility).map(([section, visible]) => (
                        <label key={section} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer">
                            <span className="font-medium capitalize">{section.replace(/([A-Z])/g, ' $1').trim()}</span>
                            <input
                                type="checkbox"
                                checked={visible}
                                onChange={() => toggleSectionVisibility(section as any)}
                                className="w-5 h-5 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
                            />
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-4">Theme</h3>
                <div className="flex gap-4">
                    <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer flex-1">
                        <input
                            type="radio"
                            name="theme"
                            value="light"
                            checked={data.settings.theme === "light"}
                            onChange={() => updateSettings({ theme: "light" })}
                            className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500"
                        />
                        <span>Light</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer flex-1">
                        <input
                            type="radio"
                            name="theme"
                            value="dark"
                            checked={data.settings.theme === "dark"}
                            onChange={() => updateSettings({ theme: "dark" })}
                            className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500"
                        />
                        <span>Dark</span>
                    </label>
                </div>
            </div>
        </div>
    );
}
