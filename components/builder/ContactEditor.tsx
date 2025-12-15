"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { useState } from "react";

export default function ContactEditor() {
    const { data, updateContact } = usePortfolio();
    const [formData, setFormData] = useState(data.contact);

    const handleChange = (field: string, value: string) => {
        const updated = { ...formData, [field]: value };
        setFormData(updated);
        updateContact(updated);
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Contact Information</h2>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                        type="email"
                        value={formData.email || ""}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="john@example.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                        type="tel"
                        value={formData.phone || ""}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="+1 (555) 123-4567"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">LinkedIn</label>
                    <input
                        type="url"
                        value={formData.linkedin || ""}
                        onChange={(e) => handleChange("linkedin", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="https://linkedin.com/in/username"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">GitHub</label>
                    <input
                        type="url"
                        value={formData.github || ""}
                        onChange={(e) => handleChange("github", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="https://github.com/username"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Twitter</label>
                    <input
                        type="url"
                        value={formData.twitter || ""}
                        onChange={(e) => handleChange("twitter", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="https://twitter.com/username"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Website</label>
                    <input
                        type="url"
                        value={formData.website || ""}
                        onChange={(e) => handleChange("website", e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500"
                        placeholder="https://yourwebsite.com"
                    />
                </div>
            </div>
        </div>
    );
}
