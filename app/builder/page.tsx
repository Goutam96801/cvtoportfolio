"use client"

import PortfolioTemplate from "@/components/portfolio/PortfolioTemplate";
import { useBuilder } from "@/context/BuilderContext";
import { cn } from "@/lib/utils";

export default function BuilderPage() {
    const { previewMode } = useBuilder();

    return (
        <div className="w-full h-full overflow-y-auto bg-black flex flex-col items-center">
            <div
                className={cn(
                    "transition-all duration-300 ease-in-out bg-white min-h-full shadow-2xl origin-top",
                    previewMode === "mobile"
                        ? "w-[375px] h-[812px] my-8 rounded-3xl border-[8px] border-zinc-800 overflow-y-auto overflow-x-hidden ring-1 ring-zinc-700/50"
                        : "w-full"
                )}
            >
                <PortfolioTemplate />
            </div>
        </div>
    )
}
