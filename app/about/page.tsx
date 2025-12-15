import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import { Sparkles, Zap, Heart, Github } from "lucide-react";

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-24 pb-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Hero Section */}
                    <div className="text-center mb-16 space-y-6 animate-fade-up">
                        <h1 className="text-5xl md:text-6xl font-black">
                            About <span className="text-gradient">FrameCV</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Your resume deserves better than a PDF. Let's turn it into a stunning portfolio website.
                        </p>
                    </div>

                    {/* Mission Section */}
                    <Card glassmorphism className="mb-12">
                        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                            FrameCV was created to bridge the gap between traditional resumes and modern portfolio websites.
                            We believe everyone deserves a professional online presence, regardless of their technical skills or budget.
                        </p>
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                            That's why FrameCV is completely free, AI-powered, and ridiculously easy to use.
                            Upload your resume, let our AI do the heavy lifting, customize to your heart's content, and deploy in one click.
                            No coding required. No credit card needed. Just pure simplicity.
                        </p>
                    </Card>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <Card className="space-y-4">
                            <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl inline-block">
                                <Sparkles className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                            </div>
                            <h3 className="text-2xl font-bold">AI-Powered</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Our intelligent AI extracts information from your resume PDF and organizes it beautifully.
                                No manual data entry required.
                            </p>
                        </Card>

                        <Card className="space-y-4">
                            <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl inline-block">
                                <Zap className="w-8 h-8 text-accent-600 dark:text-accent-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Lightning Fast</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                From upload to deployment in minutes. Our streamlined process gets you online faster than you can brew a coffee.
                            </p>
                        </Card>

                        <Card className="space-y-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl inline-block">
                                <Heart className="w-8 h-8 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Free Forever</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                No hidden costs, no premium tiers, no trial periods. FrameCV is and will always be completely free.
                            </p>
                        </Card>

                        <Card className="space-y-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl inline-block">
                                <Github className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Own Your Code</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Export your portfolio as clean HTML/CSS/JS or publish directly to GitHub Pages. You own everything.
                            </p>
                        </Card>
                    </div>

                    {/* How It Works */}
                    <Card glassmorphism>
                        <h2 className="text-3xl font-bold mb-6">How It Works</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                                    1
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Upload Your Resume</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Drop your PDF resume on our homepage or create your portfolio manually if you prefer full control from the start.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-accent-600 text-white rounded-full flex items-center justify-center font-bold">
                                    2
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">AI Parses Your Data</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Our AI intelligently extracts your personal info, skills, projects, experience, and education from your resume.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">
                                    3
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Customize & Edit</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Use our visual builder to edit sections, add projects, adjust settings, and preview your portfolio in real-time.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                                    4
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Deploy or Download</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Publish to GitHub Pages with one click or download the source code to host anywhere you want.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
            <Footer />
        </>
    );
}
