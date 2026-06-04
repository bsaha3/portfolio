import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { personalInfo } from "@/lib/data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title:
    "Biswajit Saha | Senior Software Engineer — Digital Twin & Enterprise Platforms",
  description:
    "Senior Software Engineer with 9+ years architecting enterprise-scale platforms, cloud-native systems, and digital twin engineering. Expertise in Angular, React, Python, Kubernetes, and enterprise security.",
  applicationName: "Biswajit Saha Portfolio",
  keywords: [
    "Biswajit Saha",
    "Senior Software Engineer",
    "Full Stack Engineer",
    "Digital Twin Engineer",
    "Angular",
    "React",
    "Next.js",
    "Python",
    "Kubernetes",
    "Cloud Native",
    "Enterprise Architecture",
    "General Motors",
    "Austin TX",
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.linkedin }],
  creator: personalInfo.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: personalInfo.siteUrl,
    siteName: `${personalInfo.name} — Portfolio`,
    title:
      "Biswajit Saha | Senior Software Engineer — Digital Twin & Enterprise Platforms",
    description:
      "9+ years building enterprise-scale platforms, cloud-native systems, and digital twin engineering.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biswajit Saha | Senior Software Engineer",
    description:
      "9+ years building enterprise-scale platforms, cloud-native systems, and digital twin engineering.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.currentRole,
  worksFor: {
    "@type": "Organization",
    name: personalInfo.currentCompany,
  },
  url: personalInfo.siteUrl,
  email: `mailto:${personalInfo.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Austin",
    addressRegion: "TX",
    addressCountry: "US",
  },
  sameAs: [personalInfo.linkedin, personalInfo.github],
  alumniOf: [
    "The University of Texas at Austin",
    "Biju Patnaik University of Technology",
  ],
  knowsAbout: [
    "Digital Twin Engineering",
    "Full Stack Development",
    "Cloud-Native Architecture",
    "Angular",
    "React",
    "Kubernetes",
    "Enterprise Security",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
