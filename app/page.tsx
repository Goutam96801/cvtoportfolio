"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FileUpload from "@/components/ui/FileUpload";
import {Button} from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Sparkles, Zap, Download, Github, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Spotlight } from "@/components/ui/spotlight-new";

export default function HomePage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);

    try {
      // TODO: Implement AI resume parsing
      // For now, just redirect to builder after a short delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      router.push("/builder");
    } catch (error) {
      console.error("Error processing resume:", error);
      alert("Failed to process resume. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      
      <Header />
      <main className=" w-full rounded-md  antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Spotlight/>
        <section className="pt-32 pb-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-8 animate-fade-up">
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Transform Your Resume Into a{" "}
                <span className="text-gradient">Stunning Portfolio</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Free AI-powered tool to convert your resume into a beautiful,
                customizable portfolio website in seconds.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary-500" />
                  <span>AI-Powered</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent-500" />
                  <span>Fast & Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download className="w-5 h-5 text-green-500" />
                  <span>Deployable</span>
                </div>
              </div>
            </div>

            {/* Upload Section */}
            <div className="mt-16 max-w-2xl mx-auto">
              <div className="glass-card p-8 md:p-12 animate-scale-in">
                {isProcessing ? (
                  <div className="text-center py-12">
                    <div className="inline-block w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">
                      Processing your resume...
                    </p>
                  </div>
                ) : (
                  <>
                    <FileUpload
                      onFileSelect={handleFileSelect}
                      accept=".pdf"
                      maxSize={10}
                    />

                    <div className="mt-6 text-center">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Don't have a resume handy?
                      </p>
                      <Link href="/builder">
                        <Button variant="outline" size="lg" className="group">
                          Create portfolio manually instead
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
           <div className="container mx-auto max-w-6xl">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Why Choose FrameCV?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card glassmorphism className="text-center space-y-4 hover:scale-105 transition-transform">
                <div className="inline-flex p-4 bg-primary-100 dark:bg-primary-900/30 rounded-2xl">
                  <Sparkles className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-2xl font-bold">AI-Powered Parsing</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Upload your PDF resume and let AI extract all your information automatically.
                </p>
              </Card>

              <Card glassmorphism className="text-center space-y-4 hover:scale-105 transition-transform">
                <div className="inline-flex p-4 bg-accent-100 dark:bg-accent-900/30 rounded-2xl">
                  <Zap className="w-8 h-8 text-accent-600 dark:text-accent-400" />
                </div>
                <h3 className="text-2xl font-bold">Fully Customizable</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Edit every section, customize design, and make it truly yours with our visual builder.
                </p>
              </Card>

              <Card glassmorphism className="text-center space-y-4 hover:scale-105 transition-transform">
                <div className="inline-flex p-4 bg-green-100 dark:bg-green-900/30 rounded-2xl">
                  <Github className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold">Easy Deployment</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Publish to GitHub Pages or download source code. It's that simple.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
