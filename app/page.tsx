"use client";

import ContactModal from "@/app/components/ContactModal";
import ConstellationBackground from "@/app/components/ConstellationBackground";
import { BriefcaseIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

// A bullet is either plain text or a bolded heading followed by text.
type Responsibility = string | { heading: string; text: string };

type Entry = {
  title: string;
  organization: string;
  period: string;
  summary?: string;
  responsibilities: Responsibility[];
};

export default function Home() {
  const skillCategories = [
    {
      title: "AI & Architecture",
      skills: [
        "Azure AI Foundry",
        "Microsoft Copilot Studio",
        "Model Context Protocol (MCP)",
        "Autonomous Agents",
        "OpenAI",
        "Claude Code",
        "Multi-Schema RBAC",
        "ERP Integrations",
        "REST APIs",
        "GIS",
        "Authentication",
        "Feature Ownership",
        "Agile",
        "ADO/Jira",
        "Git",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "Azure (Container Apps, ACR, Database for PostgreSQL, VNet, Blob Storage, Entra ID/SSO)",
        "AWS (EC2, S3, RDS, Aurora)",
        "GitHub Actions (Federated Credentials)",
        "CI/CD (Harness)",
        "Docker",
        "Kubernetes",
        "DigitalOcean",
        "Linux/Unix",
        "Datadog",
      ],
    },
    {
      title: "Languages & DBs",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
        "PostgreSQL/RDBMS",
        "PL/SQL",
        "HTML/CSS",
        "Java",
        "MySQL",
        "Redis",
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        "React",
        "Next.js",
        "FastAPI",
        "Express",
        "Electron",
        "llama.cpp",
        "pytest",
        "Vitest",
        "Web Design",
        "SEO",
      ],
    },
  ];

  const workExperience: Entry[] = [
    {
      title: "AI Workflow Architect | Lead Full-Stack & Cloud Engineer",
      organization: "HDS Brands",
      period: "June 2026 - Present",
      summary:
        "Spearheaded the 0-to-1 digital transformation for a 134-employee organization, replacing manual, spreadsheet-driven operations with foundational Azure cloud infrastructure and a suite of AI-powered internal and client-facing platforms.",
      responsibilities: [
        {
          heading: "Enterprise Fulfillment & AI CSR Platform",
          text: "Architected and launched a full-stack giveaway and inventory fulfillment engine (Next.js, TypeScript, React, FastAPI) for enterprise clients including Burns & McDonnell—serving ~22,000 employees across two back-to-back events and absorbing peak bursts of up to 8,000 users in the first hour—with live redemption analytics, administrative inventory controls, and an Azure AI Foundry Customer Service Representative (CSR) agent that reduced client leadership execution time by 96% (from 3 days to 1 hour) and freed the internal digital department from all-hands-on-deck live event support.",
        },
        {
          heading: "Trade Show App & AI Proposal Engine",
          text: "Engineered a mobile-ready trade show platform with QR code booth scanning and Azure Blob Storage integration, pairing real-time attendee interest capture with an AI proposal agent to auto-generate custom sales packages and surface top-30 product demand insights for bulk-purchasing cost savings.",
        },
        {
          heading: "ERP Financial Reporting Engine",
          text: "Built an automated financial reporting platform integrated directly with the company's ERP system to ingest historical order data, power interactive customer dashboards, and execute scheduled push-reporting workflows.",
        },
        {
          heading: "0-to-1 Azure Cloud & Security Architecture",
          text: "Designed the company's foundational cloud environment using Azure VNet, Azure Container Registry (ACR), and Azure Container Apps, implementing Microsoft Entra ID (SSO) and GitHub Actions CI/CD pipelines with secretless federated credentials.",
        },
        {
          heading: "Multi-Schema Database Isolation",
          text: "Architected a centralized Azure Database for PostgreSQL instance utilizing isolated per-application schemas and least-privilege RBAC roles across microservices, background workers, and AI agents to minimize security blast radius.",
        },
        {
          heading: "AI Governance & Org-Wide Enablement",
          text: "Authored the company's foundational Internal AI Usage & Ethics Policy and led technical training for 60+ employees on Microsoft Copilot workflows to standardize safe, high-leverage AI adoption across departments.",
        },
      ],
    },
    {
      title: "Software Engineer",
      organization: "Crown Castle",
      period: "July 2022 - February 2026",
      summary:
        "Engineered high-throughput geospatial analytics platforms, computer vision POCs, and automated backend workflows on AWS to accelerate enterprise telecommunications operations.",
      responsibilities: [
        {
          heading: "Geospatial Platform",
          text: "Engineered a geospatial demand analytics platform that identified 500+ tower locations and drove 200+ submitted orders, leveraging Databricks multi-TB ETL, an AWS PostgreSQL backend, and S3-cached vector tiles to process 1B+ rows with sub-second latency.",
        },
        {
          heading: "AI & Machine Learning",
          text: "Eliminated manual field review costs by developing an AI-driven competitor discovery POC using AWS Rekognition to automate market share identification on wireless towers.",
        },
        {
          heading: "Automation & Sales Acceleration",
          text: "Accelerated the sales cycle by 99%—slashing manual fiber routing engineering efforts from weeks to 5–10 minutes—by building automated routing logic with Python and REST APIs.",
        },
        {
          heading: "Backend Performance",
          text: "Optimized a regulatory hazard application's FastAPI backend using Asyncio and Asyncpg, reducing processing times from 2 minutes to under 5 seconds for concurrent requests.",
        },
        {
          heading: "DevOps & Infrastructure",
          text: "Engineered scalable AWS infrastructure (EC2, S3, RDS) and automated CI/CD pipelines to ensure 24/7 availability for client-facing applications.",
        },
        {
          heading: "Observability & Optimization",
          text: "Improved feature stability for high-traffic applications by identifying and resolving P95/P99 latency bottlenecks through Datadog RUM.",
        },
      ],
    },
  ];

  const projects: Entry[] = [
    {
      title: "Home Server / LLM Architect",
      organization: "Edge AI & Private Infrastructure",
      period: "December 2025 - Present",
      summary:
        "Architected a private, self-hosted local inference stack to run production-grade open-weight LLMs on edge hardware with real-time throughput and zero third-party API dependency.",
      responsibilities: [
        {
          heading: "Local Inference Engine",
          text: "Reduced AI operational overhead by architecting a high-performance local inference engine, achieving 24 tokens/sec on a 35B model through Q6_K quantization and CUDA kernel tuning.",
        },
        {
          heading: "Quantization & Latency Tuning",
          text: "Implemented Unsloth-optimized GGUF (Q6_K quantization) to maintain near-native model intelligence while drastically reducing memory overhead and latency.",
        },
        {
          heading: "Edge Hardware Optimization",
          text: "Configured llama.cpp to leverage Jetson-specific CUDA kernels, optimizing VRAM allocation to ensure stable, real-time performance for household AI assistants.",
        },
      ],
    },
    {
      title: "Full-Stack Engineer",
      organization: "Portfolio (huntershaw.dev)",
      period: "August 2025 - Present",
      summary:
        "Designed and containerized a production portfolio platform built with Next.js and Docker, emphasizing responsive performance, clean UX, and hardened contact workflows.",
      responsibilities: [
        "Developed a professional platform using Next.js and Docker, implementing custom CSS and interactive canvas animations to demonstrate technical depth and modern design standards.",
        "Hardened site security by architecting a Base64-encoded contact system to mitigate automated bot scraping and protect user data integrity.",
        "Leveraged Next.js performance features to optimize responsiveness and load times, ensuring a seamless experience across mobile and desktop devices.",
      ],
    },
  ];

  const renderEntryCard = (entry: Entry, index: number) => (
    <div key={index} className="card">
      <div className="mb-8">
        <h3 className="text-3xl font-bold text-white mb-3">{entry.title}</h3>
        <h3 className="text-xl text-gray-300 mb-2">{entry.organization}</h3>
        <p className="text-gray-500 font-medium mb-4">{entry.period}</p>
        {entry.summary && (
          <p className="text-lg text-gray-400 italic leading-relaxed">
            {entry.summary}
          </p>
        )}
      </div>
      <div className="space-y-5">
        {entry.responsibilities.map((responsibility, idx) => (
          <div
            key={idx}
            className="flex items-start text-gray-300 leading-relaxed"
          >
            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-4 mt-2 shrink-0"></span>
            <span>
              {typeof responsibility === "string" ? (
                responsibility
              ) : (
                <>
                  <strong className="text-white">
                    {responsibility.heading}:
                  </strong>{" "}
                  {responsibility.text}
                </>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <ConstellationBackground />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">Hunter M. Shaw</h1>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Projects
              </a>
              <a
                href="#skills"
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20"></div>
        <div className="max-w-6xl mx-auto text-center relative">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
              <span className="gradient-text">Hunter M. Shaw</span>
            </h1>
            <p className="text-lg md:text-xl font-medium text-gray-200 tracking-wide mb-4">
              AI Workflow Architect | Lead Full-Stack &amp; Cloud Engineer
            </p>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
              Architecting governance-first AI systems, autonomous workflows,
              and high-throughput cloud platforms across Azure and AWS—cutting
              operational turnarounds by 96–99% and scaling data engines past
              1B+ rows at sub-second latency.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="button-primary">
              Get In Touch
            </a>
            <Link
              href="https://www.linkedin.com/in/huntermshaw/"
              target="_blank"
              rel="noopener noreferrer"
              className="button-primary"
            >
              View LinkedIn
            </Link>
            <a className="button-primary" href="/resume" download>
              Get Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            About Me
          </h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I&#39;m an AI Workflow Architect and Lead Full-Stack &amp; Cloud
                Engineer with 5+ years of experience driving 0-to-1 enterprise
                cloud modernization, governance-first AI systems, and
                high-throughput backend architectures across Azure and AWS.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Beyond shipping production web platforms, I design end-to-end
                intelligent systems—from autonomous agents in Azure AI Foundry
                and Microsoft Copilot Studio to isolated multi-schema cloud
                infrastructure, ERP integrations, billion-row geospatial
                pipelines, and quantized local LLM inference engines on edge
                hardware.
              </p>
              <div className="space-y-3 pt-4">
                <div className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-white rounded-full mr-4"></span>
                  <span>
                    <strong className="text-white">Location:</strong>{" "}
                    Pittsburgh, PA
                  </span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-white rounded-full mr-4"></span>
                  <span>
                    <strong className="text-white">Education:</strong> B.S.
                    Computer Science, University of Pittsburgh
                  </span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-white rounded-full mr-4"></span>
                  <span>
                    <strong className="text-white">Certification:</strong>{" "}
                    Certified Associate in Python Programming (PCAP)
                  </span>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold mb-6 text-white">
                Key Strengths
              </h3>
              <div className="space-y-4">
                {[
                  "Agentic AI Systems & Governance",
                  "0-to-1 Cloud & Security Architecture (Azure & AWS)",
                  "High-Throughput Backends & Data Platforms",
                  "Edge AI & Local LLM Inference",
                  "Enterprise Integrations & Full-Stack Systems",
                  "Org-Wide AI Enablement & Technical Leadership",
                ].map((strength, index) => (
                  <div key={index} className="flex items-center text-gray-300">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-4"></span>
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative section-divider"></div>

      {/* Experience Section */}
      <section id="experience" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            Experience
          </h2>
          <div className="space-y-12">
            {workExperience.map((job, index) => renderEntryCard(job, index))}
          </div>
        </div>
      </section>

      <div className="relative section-divider"></div>

      {/* Projects Section */}
      <section id="projects" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            Projects
          </h2>
          <div className="space-y-12">
            {projects.map((project, index) => renderEntryCard(project, index))}
          </div>
        </div>
      </section>

      <div className="relative section-divider"></div>

      {/* Skills Section */}
      <section id="skills" className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category) => (
              <div key={category.title} className="card text-center">
                <h3 className="text-xl font-semibold mb-6 text-white">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative section-divider"></div>

      {/* Contact Section */}
      <section id="contact" className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 gradient-text-accent leading-tight">
            Let&#39;s Connect
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Interested in building production AI systems, modernizing cloud
            architecture, or discussing high-impact engineering leadership?
            Let&#39;s connect.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-2xl mx-auto px-4 sm:px-0">
            <ContactModal />
            <a
              href="https://www.linkedin.com/in/huntermshaw/"
              target="_blank"
              rel="noopener noreferrer"
              className="card text-center group w-full sm:flex-1 sm:max-w-xs mx-auto h-36 flex flex-col items-center justify-center"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform ">
                <BriefcaseIcon
                  className={"w-10 h-10 items-center justify-center"}
                />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                LinkedIn
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors text-center px-2">
                Connect with me
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          {/* Mobile: centered content */}
          <div className="flex flex-col items-center justify-center gap-6 md:hidden">
            <a href="https://www.digitalocean.com/?refcode=53ce2cbbf383&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge">
              <Image
                src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%201.svg"
                alt="DigitalOcean Referral Badge"
                width={96}
                height={84}
              />
            </a>
            <p className="text-gray-500 text-center text-sm">
              © 2026 Hunter M. Shaw. Built with Next.js and Tailwind CSS.
            </p>
          </div>

          {/* Desktop: badge left, text centered */}
          <div className="hidden md:flex items-center justify-between relative">
            <div className="shrink-0">
              <a href="https://www.digitalocean.com/?refcode=53ce2cbbf383&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge">
                <Image
                  src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%201.svg"
                  alt="DigitalOcean Referral Badge"
                  width={136}
                  height={124}
                />
              </a>
            </div>
            <p className="text-gray-500 text-center absolute left-1/2 transform -translate-x-1/2 text-sm">
              © 2026 Hunter M. Shaw. Built with Next.js and Tailwind CSS.
            </p>
            <div className="shrink-0 w-24"></div>
            {/* Balance the layout */}
          </div>
        </div>
      </footer>
    </div>
  );
}
