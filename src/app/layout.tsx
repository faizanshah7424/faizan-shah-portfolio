import type { Metadata } from "next";
import "./globals.css";

const geistSans = { variable: "" };
const geistMono = { variable: "" };

export const metadata: Metadata = {
  title: "Faizan Shah | CodeOrbit AI — AI & Full-Stack Developer",
  description: "I build AI-powered applications, scalable web platforms, automation systems, and modern SaaS products using Next.js, React, TypeScript, Python, and OpenAI APIs.",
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
  authors: [{ name: "Faizan Shah", url: "https://github.com/faizanshah7424" }],
  creator: "Faizan Shah",
  publisher: "CodeOrbit AI",
  metadataBase: new URL("https://github.com/faizanshah7424"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/faizanshah7424",
    title: "Faizan Shah | CodeOrbit AI — AI & Full-Stack Developer",
    description: "I build AI-powered applications, scalable web platforms, automation systems, and modern SaaS products using Next.js, React, TypeScript, Python, and OpenAI APIs.",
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
    description: "I build AI-powered applications, scalable web platforms, automation systems, and modern SaaS products using Next.js, React, TypeScript, Python, and OpenAI APIs.",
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
    "url": "https://github.com/faizanshah7424",
    "image": "https://avatars.githubusercontent.com/u/100000000?v=4", // fallback or actual avatar URL
    "email": "engr.faizanshah.dev@gmail.com",
    "telephone": "+923122376003",
    "sameAs": [
      "https://github.com/faizanshah7424",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollBehavior: "smooth" }}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const saved = localStorage.getItem('theme');
                  if (saved === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-primary-text selection:bg-sky-500/20 selection:text-sky-600 dark:selection:text-sky-300 font-sans antialiased overflow-x-hidden">
        {/* Dynamic Scroll Progress Indicator */}
        <div id="scroll-progress" />
        {children}
      </body>
    </html>
  );
}
