import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
    children: ReactNode;
    className?: string;
    glassmorphism?: boolean;
}

export default function Card({ children, className, glassmorphism = false }: CardProps) {
    return (
        <div
            className={cn(
                "rounded-2xl p-6 transition-all duration-300",
                glassmorphism
                    ? "glass-card"
                    : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg hover:shadow-xl",
                className
            )}
        >
            {children}
        </div>
    );
}
