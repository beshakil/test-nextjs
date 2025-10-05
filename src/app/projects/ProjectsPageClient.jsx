"use client";
import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";
import { ShinyButton } from "@/components/ui/shiny-button";
import { MagicCard } from "@/components/ui/magic-card";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import ProjectOne from "@/assets/project/project-one.webp";
import { ExternalLink } from "lucide-react";
import Project from "@/components/HomePage/Project/Project";

const ALL = "all";
const projects = [
  {
    id: "p1",
    title: "SaaS Analytics Dashboard",
    cover: ProjectOne,
    tags: ["web", "nextjs", "tailwind", "analytics"],
    blurb: "A real‑time analytics suite with role‑based access and charts.",
    details: "Built with Next.js App Router, streaming SSR, and server actions. Integrated with PostgreSQL and ClickHouse for analytics.",
    href: "#",
  },
  {
    id: "p2",
    title: "E‑commerce Mobile App",
    cover: ProjectOne,
    tags: ["mobile", "react-native", "stripe"],
    blurb: "Cross‑platform storefront with secure checkout and push notifications.",
    details: "React Native + Expo, Stripe payments, Firebase auth, and OTA updates for smooth releases.",
    href: "#",
  },
  {
    id: "p3",
    title: "AI Support Agent",
    cover: ProjectOne,
    tags: ["ai", "langchain", "chatgpt"],
    blurb: "An AI agent that triages tickets and drafts responses for review.",
    details: "RAG pipeline with vector search, memory, and guardrails. Integrations with Zendesk and Slack.",
    href: "#",
  },
  {
    id: "p4",
    title: "Marketing Site Redesign",
    cover: ProjectOne,
    tags: ["design", "figma", "web"],
    blurb: "High‑converting, accessible landing pages with a design system.",
    details: "Figma components, content strategy, and Tailwind implementation with Lighthouse 95+.",
    href: "#",
  },
  {
    id: "p5",
    title: "DevOps CI/CD Pipeline",
    cover: ProjectOne,
    tags: ["devops", "docker", "kubernetes"],
    blurb: "Automated builds, tests, and progressive delivery across environments.",
    details: "GitHub Actions, Docker, Helm, and monitoring with Grafana + Prometheus.",
    href: "#",
  },
];

const filters = [
  { key: ALL, label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
  { key: "ai", label: "AI" },
  { key: "devops", label: "DevOps" },
  { key: "design", label: "Design" },
];

export default function ProjectsPageClient() {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(ALL);

  const list = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTag = active === ALL || p.tags.includes(active);
      const matchesQuery = !q || [p.title, p.blurb, p.details, ...(p.tags || [])].join(" ").toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [query, active]);

  return (
   <div className="relative z-20 container mx-auto px-5 md:px-12 lg:px-24 mt-28 md:mt-48">
         <Project />
   </div>
  );
}
