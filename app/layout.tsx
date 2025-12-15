import type { Metadata } from "next";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "FrameCV - Free AI-Powered Resume to Portfolio Creator",
  description: "Convert your resume into a stunning, AI-powered portfolio website. Free, customizable, and deployable in one click.",
  keywords: ["resume to portfolio", "AI resume portfolio", "create portfolio from resume", "free portfolio builder", "no code portfolio tool", "developer portfolio generator"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <PortfolioProvider>
            {children}
          </PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
