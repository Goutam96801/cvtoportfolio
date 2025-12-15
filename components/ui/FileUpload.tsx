"use client";

import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";
import { useCallback, useState } from "react";

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    accept?: string;
    maxSize?: number; // in MB
    className?: string;
}

export default function FileUpload({
    onFileSelect,
    accept = ".pdf",
    maxSize = 10,
    className,
}: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string>("");
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    }, []);

    const validateFile = (file: File): boolean => {
        setError("");

        // Check file size
        const fileSizeMB = file.size / (1024 * 1024);
        if (fileSizeMB > maxSize) {
            setError(`File size must be less than ${maxSize}MB`);
            return false;
        }

        // Check file type
        if (accept && !file.name.match(new RegExp(`\\${accept}$`, "i"))) {
            setError(`Please upload a ${accept} file`);
            return false;
        }

        return true;
    };

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);

            const files = e.dataTransfer.files;
            if (files && files[0]) {
                const file = files[0];
                if (validateFile(file)) {
                    setSelectedFile(file);
                    onFileSelect(file);
                }
            }
        },
        [onFileSelect]
    );

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files[0]) {
            const file = files[0];
            if (validateFile(file)) {
                setSelectedFile(file);
                onFileSelect(file);
            }
        }
    };

    const clearFile = () => {
        setSelectedFile(null);
        setError("");
    };

    return (
        <div className={cn("w-full", className)}>
            <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={cn(
                    "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 text-center cursor-pointer group hover:border-primary-500",
                    isDragging
                        ? "border-primary-500 bg-primary-50 dark:bg-primary-950/20"
                        : "border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50",
                    selectedFile && "border-green-500 bg-green-50 dark:bg-green-950/20"
                )}
            >
                <input
                    type="file"
                    accept={accept}
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="file-upload"
                />

                <div className="flex flex-col items-center gap-4">
                    {selectedFile ? (
                        <>
                            <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-full">
                                <Upload className="w-12 h-12 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                                    File Selected!
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {selectedFile.name}
                                </p>
                                <button
                                    type="button"
                                    onClick={clearFile}
                                    className="mt-2 inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                                >
                                    <X className="w-4 h-4" />
                                    Remove file
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="p-4 bg-primary-100 dark:bg-primary-900/30 rounded-full group-hover:scale-110 transition-transform duration-300">
                                <Upload className="w-12 h-12 text-primary-600 dark:text-primary-400" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                    {isDragging ? "Drop your file here" : "Drop your resume here"}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    or click to browse
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-500">
                                    {accept.toUpperCase()} (max {maxSize}MB)
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {error && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400 text-center">
                    {error}
                </p>
            )}
        </div>
    );
}
