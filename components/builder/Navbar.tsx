"use client"

import { ChevronLeft, Download, Monitor, Sidebar as SidebarIcon, Smartphone, Eye, EyeOff, Edit2 } from "lucide-react";
import { Button } from "../ui/Button";
import { useState } from "react";
import { useSidebar } from "@/components/ui/sidebar";
import Link from "next/link";

const BuilderNavbar = () => {
    const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop")
    const { toggleSidebar, open } = useSidebar();

    return (
        <header className="flex h-14 items-center gap-4 border-b border-zinc-800 bg-black px-6">
            <div className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="sm" className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white h-9 w-9 p-0 rounded-lg">
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                </Link>

                <Button
                    onClick={toggleSidebar}
                    className="bg-white text-black hover:bg-zinc-200 h-9 font-medium min-w-[100px]"
                >
                    {open ? (
                        <>
                            <Eye className="w-4 h-4 mr-2" />
                            Preview
                        </>
                    ) : (
                        <>
                            <Edit2 className="w-4 h-4 mr-2" />
                            Editor
                        </>
                    )}
                </Button>
            </div>

            <div className="flex-1 flex justify-center">
                <div className="flex items-center p-1 bg-zinc-900 rounded-full border border-zinc-800">
                    <button
                        onClick={() => setPreviewMode("desktop")}
                        className={`
                            flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all
                            ${previewMode === "desktop" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}
                        `}
                    >
                        <Monitor className="w-4 h-4" />
                        Desktop
                    </button>
                    <button
                        onClick={() => setPreviewMode("mobile")}
                        className={`
                            flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all
                            ${previewMode === "mobile" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}
                        `}
                    >
                        <Smartphone className="w-4 h-4" />
                        Mobile
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <Button className="bg-white text-black hover:bg-zinc-200 text-sm h-9 font-medium shadow-lg shadow-white/10">
                    Publish
                </Button>
                <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-zinc-900 text-sm h-9">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                </Button>
            </div>
        </header>
    )
}

export default BuilderNavbar;