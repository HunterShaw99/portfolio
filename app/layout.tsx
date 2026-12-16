import type {Metadata, Viewport} from "next"; // 1. Import Viewport
import "./globals.css";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#000000",
};

export const metadata: Metadata = {
    metadataBase: new URL("https://huntershaw.dev"),
    title: "Hunter M. Shaw - AI Workflow Architect & Lead Cloud Engineer",
    description: "Hunter M. Shaw — AI Workflow Architect and Lead Full-Stack & Cloud Engineer driving enterprise cloud modernization, governance-first AI systems, and high-throughput backend architectures across Azure and AWS.",
    keywords: [
        "Hunter M. Shaw",
        "Hunter Shaw",
        "AI Workflow Architect",
        "AI Architect",
        "Lead Full-Stack Engineer",
        "Cloud Engineer",
        "Azure AI Foundry",
        "Microsoft Copilot Studio",
        "Model Context Protocol",
        "MCP",
        "Autonomous Agents",
        "Agentic AI",
        "AI Governance",
        "Edge AI",
        "Local LLM Inference",
        "llama.cpp",
        "Microsoft Azure",
        "Azure Container Apps",
        "Azure Database for PostgreSQL",
        "Microsoft Entra ID",
        "Multi-Schema RBAC",
        "ERP Integrations",
        "software engineer",
        "full-stack developer",
        "AWS solutions architect",
        "GIS platforms",
        "TypeScript",
        "Python",
        "FastAPI",
        "React",
        "Next.js",
        "PostgreSQL",
        "cloud modernization",
        "AWS",
        "DigitalOcean",
        "Docker",
        "Kubernetes",
        "CI/CD Pipelines",
        "GitHub Actions",
        "Digital transformation",
        "REST API",
        "Real-time data analysis",
        "Sales pipeline automation",
        "PCAP Certified",
        "Certified Associate in Python Programming",
        "Datadog",
        "Pittsburgh Software Engineer",
        "University of Pittsburgh Alumni",
        "AWS Rekognition",
        "Databricks"
    ],
    authors: [{name: "Hunter M. Shaw"}],
    creator: "Hunter M. Shaw",
    publisher: "Hunter M. Shaw",

    icons: {
        icon: "/favicon.ico",
    },

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        title: "Hunter M. Shaw - AI Workflow Architect & Lead Cloud Engineer",
        description: "AI Workflow Architect and Lead Full-Stack & Cloud Engineer driving enterprise cloud modernization, governance-first AI systems, and high-throughput backend architectures across Azure and AWS.",
        siteName: "Hunter M. Shaw Portfolio",
        url: "/",
        images: [
            {
                url: "/hunter-shaw-software-engineer.png",
                width: 1200,
                height: 630,
                alt: "Hunter M. Shaw - AI Workflow Architect & Lead Cloud Engineer",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Hunter M. Shaw - AI Workflow Architect & Lead Cloud Engineer",
        description: "AI Workflow Architect and Lead Full-Stack & Cloud Engineer driving enterprise cloud modernization, governance-first AI systems, and high-throughput backend architectures across Azure and AWS.",
        images: ["/hunter-shaw-software-engineer.png"],
    },
    alternates: {
        canonical: "/",
    },
    category: "technology",
    classification: "AI Architecture & Cloud Engineering Portfolio",
    verification: {
        google: "your-google-site-verification-code",
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Hunter M. Shaw",
        "url": "https://huntershaw.dev",
        "jobTitle": "AI Workflow Architect | Lead Full-Stack & Cloud Engineer",
        "image": "https://huntershaw.dev/hunter-shaw-software-engineer.png",
        "sameAs": [
            "https://www.linkedin.com/in/huntermshaw/",
            "https://github.com/HunterShaw99",
        ],
        "knowsAbout": [
            "AI Workflow Architecture",
            "Azure AI Foundry",
            "Autonomous Agents",
            "Model Context Protocol (MCP)",
            "Microsoft Copilot Studio",
            "Edge AI & Local LLM Inference",
            "llama.cpp",
            "Microsoft Azure",
            "Amazon Web Services (AWS)",
            "Python",
            "FastAPI",
            "TypeScript",
            "React",
            "Next.js",
            "PostgreSQL",
            "GIS",
            "Databricks",
            "AWS Rekognition"
        ],
    };

    return (
        <html lang="en">
        <body
            className={`antialiased bg-gray-900 text-gray-100 selection:bg-emerald-700 selection:text-white`}
        >
        <script suppressHydrationWarning
            type="application/ld+json"
            dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
        />
        {children}
        </body>
        </html>
    );
}