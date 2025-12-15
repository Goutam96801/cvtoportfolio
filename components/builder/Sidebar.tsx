"use client"

import {
    Briefcase,
    ChevronRight,
    Folder,
    GraduationCap,
    LayoutDashboard,
    Mail,
    Settings,
    User,
    Award,
    Brain,
    Bookmark
} from "lucide-react"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
    useSidebar
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { usePortfolio } from "@/context/PortfolioContext";
import { Plus, Trash2 } from "lucide-react";


const navigationItems = [
    {
        id: "personal",
        title: "Personal Info",
        icon: User,
    },
    {
        id: "skills",
        title: "Skills",
        icon: Brain,
    },
    {
        id: "projects",
        title: "Projects",
        icon: Folder,
    },
    {
        id: "experience",
        title: "Experience",
        icon: Briefcase,
    },
    {
        id: "education",
        title: "Education",
        icon: GraduationCap,
    },
    {
        id: "achievements",
        title: "Achievements",
        icon: Award,
    },
    {
        id: "socials",
        title: "Socials",
        icon: Mail,
    },
    {
        id: "settings",
        title: "Settings",
        icon: Settings,
    },
]

export function BuilderSidebar() {
    const { state } = useSidebar()
    const [activeTab, setActiveTab] = useState("personal");
    const { data, updateSettings, updateSection } = usePortfolio();

    // We increase width to accommodate both the rail and the form panel
    const customStyle = {
        "--sidebar-width": "28rem",
    } as React.CSSProperties;

    const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        updateSettings({ [e.target.name]: e.target.value });
    };

    const handleSkillChange = (index: number, value: string) => {
        const newItems = [...data.sections.about.skills.items];
        newItems[index] = value;
        updateSection("about", {
            ...data.sections.about,
            skills: { ...data.sections.about.skills, items: newItems }
        });
    };

    const addSkill = () => {
        const newItems = [...data.sections.about.skills.items, ""];
        updateSection("about", {
            ...data.sections.about,
            skills: { ...data.sections.about.skills, items: newItems }
        });
    };

    const removeSkill = (index: number) => {
        const newItems = data.sections.about.skills.items.filter((_, i) => i !== index);
        updateSection("about", {
            ...data.sections.about,
            skills: { ...data.sections.about.skills, items: newItems }
        });
    };

    return (
        <Sidebar collapsible="offcanvas" className="border-r border-zinc-800 bg-black text-white" style={customStyle}>
            <div className="flex h-full w-full">
                {/* Icon Rail */}
                <div className="flex flex-col items-center py-4 border-r border-zinc-800 w-[60px] bg-zinc-950/50">
                    <div className="mb-4">
                        <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-black font-bold">
                            <User className="h-6 w-6" />
                        </div>
                    </div>

                    <nav className="flex-1 flex flex-col gap-2 w-full px-2">
                        {navigationItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "p-2 rounded-lg transition-all duration-200 group relative flex justify-center",
                                    activeTab === item.id
                                        ? "text-white bg-zinc-800"
                                        : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
                                )}
                                title={item.title}
                            >
                                <item.icon className="h-5 w-5" />
                                {activeTab === item.id && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full -ml-2" />
                                )}
                            </button>
                        ))}
                    </nav>

                    <div className="mt-auto px-2">
                        <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                            <Settings className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Form Panel */}
                <div className="flex-1 flex flex-col h-full bg-zinc-950">
                    <SidebarHeader className="h-14 flex items-center px-6 border-b border-zinc-900">
                        <h2 className="font-semibold text-lg">
                            {navigationItems.find(i => i.id === activeTab)?.title}
                        </h2>
                    </SidebarHeader>

                    <ScrollArea className="flex-1">
                        <div className="p-6 space-y-6">
                            {/* Dynamic Forms */}
                            {activeTab === "personal" && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-400">Full Name</label>
                                        <input
                                            name="name"
                                            type="text"
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
                                            value={data.settings.name}
                                            onChange={handlePersonalChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-400">Professional Title</label>
                                        <input
                                            name="title"
                                            type="text"
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
                                            value={data.settings.title}
                                            onChange={handlePersonalChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-400">Location</label>
                                        <input
                                            name="location"
                                            type="text"
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
                                            value={data.settings.location}
                                            onChange={handlePersonalChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-400">Short Summary</label>
                                        <textarea
                                            name="summary"
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white min-h-[100px] focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all resize-none"
                                            value={data.settings.summary}
                                            onChange={handlePersonalChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-zinc-400">Profile Image URL</label>
                                        <input
                                            name="profileImage"
                                            type="text"
                                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
                                            value={data.settings.profileImage}
                                            onChange={handlePersonalChange}
                                        />
                                    </div>
                                </div>
                            )}

                            {activeTab === "skills" && (
                                <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-zinc-400">Skills List</label>
                                        <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={addSkill}>
                                            <Plus className="w-3 h-3 mr-1" /> Add Skill
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                                        {data.sections.about.skills.items.map((skill, index) => (
                                            <div key={index} className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={skill}
                                                    onChange={(e) => handleSkillChange(index, e.target.value)}
                                                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-zinc-700 transition-all"
                                                />
                                                <Button size="sm" variant="ghost" className="h-10 w-10 text-zinc-500 hover:text-red-500" onClick={() => removeSkill(index)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab !== "personal" && activeTab !== "skills" && (
                                <div className="text-center py-20 text-zinc-500">
                                    <p>Form for {activeTab} coming soon...</p>
                                </div>
                            )}

                        </div>
                    </ScrollArea>
                </div>
            </div>

        </Sidebar>
    )
}