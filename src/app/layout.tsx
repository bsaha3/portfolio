import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Biswajit Saha | Senior Full Stack Engineer & AI Platform Architect",
  description:
    "Full Stack Software Engineer with 8+ years of experience building scalable, high-performance enterprise platforms and AI-powered systems. Expertise in React, Node.js, Python FastAPI, Kubernetes, and modern AI systems.",
  keywords: [
    "Biswajit Saha",
    "Full Stack Engineer",
    "AI Platform Architect",
    "React",
    "Node.js",
    "Python",
    "Kubernetes",
    "Austin TX",
  ],
  authors: [{ name: "Biswajit Saha" }],
  openGraph: {
    title: "Biswajit Saha | Senior Full Stack Engineer",
    description:
      "Building intelligent platforms that scale. 8+ years of full-stack engineering experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
