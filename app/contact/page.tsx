import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import {Button} from "@/components/ui/Button";
import { Mail, MessageSquare, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen pt-24 pb-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Hero Section */}
                    <div className="text-center mb-16 space-y-6 animate-fade-up">
                        <h1 className="text-5xl md:text-6xl font-black">
                            Get In <span className="text-gradient">Touch</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Have questions, feedback, or just want to say hi? We'd love to hear from you!
                        </p>
                    </div>

                    {/* Contact Cards */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <Card glassmorphism className="text-center space-y-4 hover:scale-105 transition-transform">
                            <div className="inline-flex p-4 bg-primary-100 dark:bg-primary-900/30 rounded-2xl">
                                <Mail className="w-10 h-10 text-primary-600 dark:text-primary-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Email Us</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Send us an email and we'll get back to you as soon as possible.
                            </p>
                            <a href="mailto:hello@framecv.com">
                                <Button className="mt-4">
                                    Send Email
                                    <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </a>
                        </Card>

                        <Card glassmorphism className="text-center space-y-4 hover:scale-105 transition-transform">
                            <div className="inline-flex p-4 bg-accent-100 dark:bg-accent-900/30 rounded-2xl">
                                <MessageSquare className="w-10 h-10 text-accent-600 dark:text-accent-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Feedback</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Your feedback helps us improve FrameCV for everyone.
                            </p>
                            <a href="mailto:feedback@framecv.com">
                                <Button variant="secondary" className="mt-4">
                                    Share Feedback
                                    <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </a>
                        </Card>
                    </div>

                    {/* FAQ Section */}
                    <Card glassmorphism>
                        <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    Is FrameCV really free?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Yes! FrameCV is completely free with no hidden costs, premium tiers, or trial periods.
                                    We believe everyone deserves a professional portfolio.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    What file formats do you support?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Currently, we support PDF resumes up to 10MB. We're working on adding support for more formats like DOCX and plain text.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    How does the AI parsing work?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Our AI analyzes your resume PDF, extracts text content, and intelligently categorizes information
                                    into sections like experience, education, skills, and projects. You can always edit or refine the results.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    Can I customize my portfolio?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Absolutely! Our visual builder lets you edit every section, toggle visibility, customize colors,
                                    and preview changes in real-time before deploying.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    How do I deploy my portfolio?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    You have two options: publish directly to GitHub Pages (requires GitHub account) or download
                                    the source code as HTML/CSS/JS files to host anywhere you like.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-primary-600 dark:text-primary-400">
                                    Is my data secure?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Your data is stored locally in your browser. We don't store your resume or personal information on our servers.
                                    You have full control and ownership of your data.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </main>
            <Footer />
        </>
    );
}
