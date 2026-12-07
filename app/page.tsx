"use client";

import ContactModal from "@/app/components/ContactModal";
import HeroParticles from "@/app/components/HeroParticles";
import { BriefcaseIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

// A bullet is either plain text or a bolded heading followed by text.
type Responsibility = string | { heading: string; text: string };

type Job = {
  title: string;
  company: string;
  period: string;
  summary?: string;
  responsibilities: Responsibility[];
};

export default function Home() {
  const skillCategories = [
    {
      title: "Languages & DBs",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
        "PostgreSQL",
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
      title: "AI Architecture",
      skills: [
        "Azure AI Foundry",
        "Microsoft Copilot Studio",
        "Model Context Protocol (MCP)",
        "OpenAI",
        "Claude Code",
        "ERP Integrations",
        "REST APIs",
        "GIS",
        "Authentication",
        "Feature Ownership",
        "Agile",
        "Git",
        "Jira",
      ],
    },
  ];

  const workExperience: Job[] = [
    {
      title: "AI Workflow Architect | Lead Full-Stack & Cloud Engineer",
      company: "HDS Brands",
      period: "June 2026 - Present",
      summary:
        "Spearheaded the 0-to-1 digital transformation for a 134-employee organization, replacing manual spreadsheet-driven operations with a foundational Azure cloud infrastructure and a suite of AI-powered internal and client-facing web applications.",
      responsibilities: [
        {
          heading: "Enterprise Fulfillment & AI CSR Platform",
          text: "Architected and launched a full-stack giveaway and inventory fulfillment engine (Next.js, TypeScript, React, FastAPI) for enterprise clients including Burns & McDonnell, featuring live redemption analytics, administrative inventory controls, and an Azure AI Foundry Customer Service Representative (CSR) agent that reduced client leadership execution time by 96% (from up to 3 business days to 1 hour) and freed the internal digital department from all-hands-on-deck support during a live event.",
        },
        {
          heading: "Trade Show Apps & AI Proposal Engine",
          text: "Engineered a mobile-ready trade show web app with QR code booth scanning and Azure Blob Storage integration, pairing real-time attendee interest capture with an AI proposal agent to auto-generate custom sales packages and surface top-30 product demand insights for bulk purchasing & cost savings.",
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
          text: "Architected a centralized Azure Database for PostgreSQL instance utilizing isolated per-application schemas and least-privilege RBAC roles across microservices, background workers, and AI agents to minimize security risks.",
        },
        {
          heading: "AI Governance & Org-Wide Enablement",
          text: "Authored the company's foundational internal AI usage & ethics policy and led technical training for 60+ employees on Microsoft Copilot workflows to standardize safe, high-leverage AI adoption across departments.",
        },
      ],
    },
    {
      title: "Software Engineer",
      company: "Crown Castle",
      period: "July 2022 - February 2026",
      summary:
        "Leveraging full-stack development tools to create scalable web applications and GIS solutions that drive business value and operational efficiency.",
      responsibilities: [
        "Engineered a geospatial demand analytics platform that identified 500+ new tower build locations and drove 200+ submitted orders. Architected the backend to support real-time spatial analysis of 1B+ rows in an AWS-hosted PostgreSQL database , utilizing Databricks for multi-TB ETL and S3-cached vector tiles to maintain sub-second query latency for sales engineers",
        "Eliminated manual field review costs by developing an AI-driven competitor discovery POC, using AWS Rekognition to automate market share identification on wireless towers",
        "Accelerated the sales cycle by 99% through the automation of complex fiber routing logic using Python and REST APIs. Reduced manual engineering efforts from weeks to 5-10 minutes, enabling the sales team to scale output and capture market opportunities faster",
        "Updated regulatory application that identified environmental hazards, utilizing Asyncpg and Asyncio in a FastAPI backend to process multiple requests, taking runs from 1-2 minutes to 3-5 seconds wait",
        "Engineered and managed scalable AWS infrastructure (EC2, S3, RDS) and CI/CD pipelines to ensure 24/7 availability for client-facing applications",
        "Improved feature stability for high-traffic applications by identifying and resolving P99, P75 latency bottlenecks using Datadog RUM",
      ],
    },
    {
      title: "Software Engineer",
      company: "Personal Project - Portfolio Website",
      period: "August 2025 - Present",
      summary:
        "Designed and developed a modern, responsive portfolio website showcasing professional experience and technical expertise using Next.js and contemporary web technologies, and the ability to create polished, production-ready applications.",
      responsibilities: [
        "Developed a professional platform using Next.js and Docker, implementing advanced CSS and animations to demonstrate technical depth and modern design standards",
        "Hardened site security by architecting a Base64-encoded contact system to mitigate automated bot scraping and protect user data integrity",
        "Leveraged Next.js performance features to optimize responsiveness and load times, ensuring a seamless experience across mobile and desktop devices",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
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
        <HeroParticles />
        <div className="max-w-6xl mx-auto text-center relative">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
              <span className="gradient-text">Hunter M. Shaw</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
              Full-Stack Software Engineer specializing in React, JavaScript,
              and AWS. Building scalable web applications and GIS solutions that
              drive business value.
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
            {/* Disabled while the resume PDF is being updated. To re-enable, restore:
                <a className="button-primary" href="/resume" download>Get Resume</a> */}
            <button
              type="button"
              className="button-primary"
              disabled
              title="Resume is being updated, check back soon"
            >
              Get Resume
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            About Me
          </h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I&#39;m a passionate software engineer with over 3 years of
                experience developing full-stack web applications at Crown
                Castle. I specialize in creating scalable solutions using modern
                technologies like React, JavaScript, and AWS.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My expertise lies in building GIS web applications and
                data-driven solutions that help organizations make informed
                decisions and optimize their operations.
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
                  "Full-Stack Web Development",
                  "GIS Web Applications",
                  "AWS Cloud Solutions",
                  "Agile Development",
                  "Thought Leadership",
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

      <div className="section-divider"></div>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center gradient-text-accent leading-tight">
            Experience
          </h2>
          <div className="space-y-12">
            {workExperience.map((job, index) => (
              <div key={index} className="card">
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {job.title}
                  </h3>
                  <h3 className="text-xl text-gray-300 mb-2">{job.company} </h3>
                  <p className="text-gray-500 font-medium mb-4">{job.period}</p>
                  {job.summary && (
                    <span className="text-lg text-gray-400 italic leading-relaxed">
                      {job.summary}
                    </span>
                  )}
                </div>
                <div className="space-y-5 text-wrap: balance">
                  {job.responsibilities.map((responsibility, idx) => (
                    <div
                      key={idx}
                      className="flex items-start text-gray-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full mr-4 mt-2 shrink-0"></span>
                      <span className="text-wrap:wrap">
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
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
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

      <div className="section-divider"></div>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 gradient-text-accent leading-tight">
            Let&#39;s Connect
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            I&#39;m always interested in discussing new opportunities and
            exciting projects.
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
