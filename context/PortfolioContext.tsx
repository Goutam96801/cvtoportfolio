"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PortfolioData, defaultPortfolioData } from "@/types/portfolio";
import { saveToLocalStorage, getFromLocalStorage } from "@/lib/utils";

const STORAGE_KEY = "framecv_portfolio_data_v2";

interface PortfolioContextType {
    data: PortfolioData;
    updateData: (newData: Partial<PortfolioData>) => void;
    updateSection: <K extends keyof PortfolioData["sections"]>(section: K, value: PortfolioData["sections"][K]) => void;
    updateSettings: (settings: Partial<PortfolioData["settings"]>) => void;
    resetData: () => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<PortfolioData>(defaultPortfolioData);

    // Load from localStorage on mount
    useEffect(() => {
        const savedData = getFromLocalStorage<PortfolioData>(STORAGE_KEY);
        if (savedData) {
            // Merge saved data with default data to ensure new fields are present
            setData((prev) => ({
                ...prev,
                ...savedData,
                sections: { ...prev.sections, ...savedData.sections }
            }));
        }
    }, []);

    // Save to localStorage whenever data changes
    useEffect(() => {
        saveToLocalStorage(STORAGE_KEY, data);
    }, [data]);

    const updateData = (newData: Partial<PortfolioData>) => {
        setData((prev) => ({ ...prev, ...newData }));
    };

    const updateSection = <K extends keyof PortfolioData["sections"]>(
        section: K,
        value: PortfolioData["sections"][K]
    ) => {
        setData((prev) => ({
            ...prev,
            sections: {
                ...prev.sections,
                [section]: value,
            },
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

    return (
        <PortfolioContext.Provider
            value={{
                data,
                updateData,
                updateSection,
                updateSettings,
                resetData,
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
