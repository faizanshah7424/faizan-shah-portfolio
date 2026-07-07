import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faizan Shah | CodeOrbit AI — AI & Full-Stack Developer",
  description: "Building Intelligent Web Applications with AI. Specializing in Next.js, TypeScript, OpenAI API, Multi-Agent Systems, and scalable SaaS platforms.",
  keywords: [
    "Faizan Shah",
    "CodeOrbit AI",
    "AI Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "OpenAI API Specialist",
    "SaaS Developer",
    "Karachi Pakistan",
    "Web Automation",
    "AI Agents"
  ],
  authors: [{ name: "Faizan Shah", url: "https://codeorbit.ai" }],
  creator: "Faizan Shah",
  publisher: "CodeOrbit AI",
  metadataBase: new URL("https://codeorbit.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codeorbit.ai",
    title: "Faizan Shah | CodeOrbit AI — AI & Full-Stack Developer",
    description: "Building Intelligent Web Applications with AI. Specializing in Next.js, TypeScript, OpenAI API, Multi-Agent Systems, and scalable SaaS platforms.",
    siteName: "CodeOrbit AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Faizan Shah — AI & Full-Stack Developer Portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Faizan Shah | CodeOrbit AI — AI & Full-Stack Developer",
    description: "Building Intelligent Web Applications with AI. Specializing in Next.js, TypeScript, OpenAI API, Multi-Agent Systems, and scalable SaaS platforms.",
    images: ["/og-image.png"],
    creator: "@FaizanShah"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Faizan Shah",
    "alternateName": "CodeOrbit AI",
    "jobTitle": "AI & Full-Stack Developer",
    "url": "https://codeorbit.ai",
    "image": "https://codeorbit.ai/profile.png",
    "sameAs": [
      "https://github.com/Faizan-shah-portfolio", // using repo format or actual Github URL
      "https://linkedin.com/in/faizanshah"
    ],
    "knowsAbout": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "OpenAI API",
      "AI Agents",
      "Multi-Agent Systems",
      "RAG",
      "Full-Stack Web Development",
      "SaaS Development"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Karachi",
      "addressCountry": "Pakistan"
    }
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full dark antialiased`}
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-slate-950 text-slate-50 selection:bg-sky-500/20 selection:text-sky-300 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
