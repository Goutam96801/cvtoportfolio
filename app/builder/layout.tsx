import type { Metadata } from "next";
import "../globals.css";
import BuilderNavbar from "@/components/builder/Navbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { BuilderSidebar } from "@/components/builder/Sidebar";

export const metadata: Metadata = {
    title: "FrameCV - Free AI-Powered Resume to Portfolio Creator",
    description: "Convert your resume into a stunning, AI-powered portfolio website. Free, customizable, and deployable in one click.",
    keywords: ["resume to portfolio", "AI resume portfolio", "create portfolio from resume", "free portfolio builder", "no code portfolio tool", "developer portfolio generator"],
};

import { BuilderProvider } from "@/context/BuilderContext";

export default function BuilderLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <BuilderProvider>
            <div className="h-screen overflow-hidden bg-black text-white">
                <SidebarProvider defaultOpen={true}>
                    <BuilderSidebar />
                    <SidebarInset className="flex flex-col h-screen overflow-hidden gap-0">
                        <div className="flex-none z-10">
                            <BuilderNavbar />
                        </div>
                        <main className="flex-1 overflow-y-auto relative bg-zinc-950/50">
                            {children}
                        </main>
                    </SidebarInset>
                </SidebarProvider>
            </div>
        </BuilderProvider>
    );
}
