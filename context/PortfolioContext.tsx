"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PortfolioData, defaultPortfolioData } from "@/types/portfolio";
import { saveToLocalStorage, getFromLocalStorage } from "@/lib/utils";

const STORAGE_KEY = "framecv_portfolio_data";

interface PortfolioContextType {
    data: PortfolioData;
    updatePersonalInfo: (info: Partial<PortfolioData["personalInfo"]>) => void;
    updateSkills: (skills: PortfolioData["skills"]) => void;
    updateProjects: (projects: PortfolioData["projects"]) => void;
    updateExperiences: (experiences: PortfolioData["experiences"]) => void;
    updateEducation: (education: PortfolioData["education"]) => void;
    updateAchievements: (achievements: PortfolioData["achievements"]) => void;
    updateContact: (contact: Partial<PortfolioData["contact"]>) => void;
    updateSettings: (settings: Partial<PortfolioData["settings"]>) => void;
    resetData: () => void;
    loadFromParsedData: (parsedData: Partial<PortfolioData>) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<PortfolioData>(defaultPortfolioData);

    // Load from localStorage on mount
    useEffect(() => {
        const savedData = getFromLocalStorage<PortfolioData>(STORAGE_KEY);
        if (savedData) {
            setData(savedData);
        }
    }, []);

    // Save to localStorage whenever data changes
    useEffect(() => {
        saveToLocalStorage(STORAGE_KEY, data);
    }, [data]);

    const updatePersonalInfo = (info: Partial<PortfolioData["personalInfo"]>) => {
        setData((prev) => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, ...info },
        }));
    };

    const updateSkills = (skills: PortfolioData["skills"]) => {
        setData((prev) => ({ ...prev, skills }));
    };

    const updateProjects = (projects: PortfolioData["projects"]) => {
        setData((prev) => ({ ...prev, projects }));
    };

    const updateExperiences = (experiences: PortfolioData["experiences"]) => {
        setData((prev) => ({ ...prev, experiences }));
    };

    const updateEducation = (education: PortfolioData["education"]) => {
        setData((prev) => ({ ...prev, education }));
    };

    const updateAchievements = (achievements: PortfolioData["achievements"]) => {
        setData((prev) => ({ ...prev, achievements }));
    };

    const updateContact = (contact: Partial<PortfolioData["contact"]>) => {
        setData((prev) => ({
            ...prev,
            contact: { ...prev.contact, ...contact },
        }));
    };

    const updateSettings = (settings: Partial<PortfolioData["settings"]>) => {
        setData((prev) => ({
            ...prev,
            settings: { ...prev.settings, ...settings },
        }));
    };

    const resetData = () => {
        setData(defaultPortfolioData);
    };

    const loadFromParsedData = (parsedData: Partial<PortfolioData>) => {
        setData((prev) => ({ ...prev, ...parsedData }));
    };

    return (
        <PortfolioContext.Provider
            value={{
                data,
                updatePersonalInfo,
                updateSkills,
                updateProjects,
                updateExperiences,
                updateEducation,
                updateAchievements,
                updateContact,
                updateSettings,
                resetData,
                loadFromParsedData,
            }}
        >
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error("usePortfolio must be used within a PortfolioProvider");
    }
    return context;
}
