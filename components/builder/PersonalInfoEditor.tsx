"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useState } from "react";

export default function PersonalInfoEditor() {
    const { data, updatePersonalInfo } = usePortfolio();
    const [formData, setFormData] = useState(data.personalInfo);

    const handleChange = (field: string, value: string) => {
        const updated = { ...formData, [field]: value };
        setFormData(updated);
        updatePersonalInfo(updated);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Personal Information</h2>

            <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="John Doe"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Professional Title *</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Full Stack Developer"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Bio *</label>
                <textarea
                    value={formData.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Tell us about yourself..."
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                    type="text"
                    value={formData.location || ""}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="San Francisco, CA"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Profile Image URL</label>
                <input
                    type="url"
                    value={formData.profileImage || ""}
                    onChange={(e) => handleChange("profileImage", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg"
                />
            </div>
        </div>
    );
}
