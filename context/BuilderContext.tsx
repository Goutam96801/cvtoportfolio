"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type PreviewMode = "desktop" | "mobile";

interface BuilderContextType {
    previewMode: PreviewMode;
    setPreviewMode: (mode: PreviewMode) => void;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export function BuilderProvider({ children }: { children: ReactNode }) {
    const [previewMode, setPreviewMode] = useState<PreviewMode>("desktop");

    return (
        <BuilderContext.Provider value={{ previewMode, setPreviewMode }}>
            {children}
        </BuilderContext.Provider>
    );
}

export function useBuilder() {
    const context = useContext(BuilderContext);
    if (context === undefined) {
        throw new Error("useBuilder must be used within a BuilderProvider");
    }
    return context;
}
