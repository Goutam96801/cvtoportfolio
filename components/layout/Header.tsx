"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import {Button} from "../ui/Button";
import { useTheme } from "next-themes";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTrigger } from "../ui/drawer";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [hasLoaded, setHasLoaded] = useState(false);
    const lastScrollY = useRef(0);
    const { theme, setTheme } = useTheme();

    useEffect(() => {
        const timer = setTimeout(() => {
            setHasLoaded(true)
        }, 100)

        const controlNavbar = () => {
            if (typeof window !== "undefined") {
                const currentScrollY = window.scrollY

                console.log("[v0] Scroll event - currentScrollY:", currentScrollY, "lastScrollY:", lastScrollY.current)

                // Only hide/show after scrolling past 50px to avoid flickering at top
                if (currentScrollY > 50) {
                    if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 5) {
                        // Scrolling down - hide navbar
                        console.log("[v0] Hiding navbar - scrolling down")
                        setIsVisible(false)
                    } else if (lastScrollY.current - currentScrollY > 5) {
                        // Scrolling up - show navbar
                        console.log("[v0] Showing navbar - scrolling up")
                        setIsVisible(true)
                    }
                } else {
                    // Always show navbar when near top
                    console.log("[v0] Showing navbar - near top")
                    setIsVisible(true)
                }

                lastScrollY.current = currentScrollY
            }
        }

        if (typeof window !== "undefined") {
            window.addEventListener("scroll", controlNavbar, { passive: true })
            console.log("[v0] Scroll listener added")

            return () => {
                window.removeEventListener("scroll", controlNavbar)
                clearTimeout(timer)
                console.log("[v0] Scroll listener removed")
            }
        }

        return () => clearTimeout(timer)
    }, [])

    return (
        <nav
            className={`fixed top-4  md:top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-20 md:-translate-y-24 opacity-0"
                } ${hasLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{
                transition: hasLoaded ? "all 0.5s ease-out" : "opacity 0.8s ease-out, transform 0.8s ease-out",
            }}
        >
            {/* Main Navigation */}
            <div className="w-[90vw] max-w-xs md:max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur-md border dark:border-white/20 border-black/20 rounded-full px-4 py-3 md:px-6 md:py-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="flex items-center transition-transform duration-200 cursor-pointer"
                        >
                            <h1>FrameCV</h1>
                        </Link>

                        <div className="hidden md:flex items-center space-x-8">
                            <Link
                                href='/about'
                                className=" hover:scale-105 transition-all duration-200 font-medium cursor-pointer"
                            >
                                About
                            </Link>
                             <Link
                                href='/report'
                                className=" hover:scale-105 transition-all duration-200 font-medium cursor-pointer"
                            >
                                Report an issue
                            </Link>

                            <button
                                onClick={() => theme === 'light' ? setTheme('dark') : setTheme('light')}
                                className=" hover:scale-105 transition-all duration-200 font-medium cursor-pointer"
                            >
                                {theme === 'light' ? <Sun /> : <Moon />}
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <Drawer direction="right">
                                <DrawerTrigger asChild>
                                    <Menu />
                                </DrawerTrigger>
                                <DrawerContent>
                                    <DrawerHeader className="flex p-4 flex-row gap-4 justify-between">
                                        <Link
                                            href="/"
                                            className="flex items-center transition-transform duration-200 cursor-pointer"
                                        >
                                            <h1>DevPath</h1>
                                        </Link>
                                        <DrawerClose><X /></DrawerClose>
                                    </DrawerHeader>
                                    <div className="flex flex-col space-y-1 px-4">
                                        <Link
                                            href='/resources'
                                            className=" hover:scale-105 transition-all duration-200 font-medium cursor-pointer  py-3"
                                        >
                                            Resources
                                        </Link>

                                    </div>
                                    <DrawerFooter className="flex p-4 flex-row gap-4">
                                        <button
                                            onClick={() => theme === 'light' ? setTheme('dark') : setTheme('light')}
                                            className=" hover:scale-105 transition-all duration-200 font-medium cursor-pointer  py-3 flex-1"
                                        >
                                            {theme === 'light' ? <Sun /> : <Moon />}
                                        </button>
                                    </DrawerFooter>

                                </DrawerContent>
                            </Drawer>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
