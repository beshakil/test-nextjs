"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";
import { ShinyButton } from "@/components/ui/shiny-button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { MagicCard } from "@/components/ui/magic-card";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { BotMessageSquare, Infinity, MessagesSquare, PanelsTopLeft, TabletSmartphone, CodeXml, Sparkles } from "lucide-react";
import Service from "@/components/HomePage/Service/Service";

const ALL = "all";
const services = [
    {
        key: "web",
        title: "Web Development",
        icon: CodeXml,
        blurb: "Modern, SEO-ready, blazing-fast web apps.",
        details: "We build SSR/SSG Next.js apps, integrate headless CMS, and optimize Core Web Vitals for growth.",
        tags: ["web", "frontend"],
    },
    {
        key: "apps",
        title: "Apps Development",
        icon: TabletSmartphone,
        blurb: "Cross‑platform mobile with React Native/Flutter.",
        details: "Unified codebases, native performance, secure auth, analytics, and CI/CD for rapid releases.",
        tags: ["mobile", "app"],
    },
    {
        key: "agents",
        title: "AI Agent Development",
        icon: BotMessageSquare,
        blurb: "Task‑oriented AI agents for ops and support.",
        details: "ChatGPT, LangChain, Vapi, n8n orchestration, tools, and RAG pipelines tailored to your workflows.",
        tags: ["ai", "automation"],
    },
    {
        key: "chatbot",
        title: "AI Chatbot Development",
        icon: MessagesSquare,
        blurb: "Smart, multilingual chat with CRM hooks.",
        details: "Custom chatbots with memory, guardrails, analytics, and omni‑channel handoff.",
        tags: ["ai", "chat"],
    },
    {
        key: "devops",
        title: "DevOps Engineering",
        icon: Infinity,
        blurb: "Ship faster with automated pipelines.",
        details: "IaC, containerization, observability, and secure deployments across clouds.",
        tags: ["devops", "cloud"],
    },
    {
        key: "design",
        title: "UI/UX Design",
        icon: PanelsTopLeft,
        blurb: "Polished, accessible, conversion‑first UI.",
        details: "Design systems, prototyping, usability testing, and responsive Tailwind implementations.",
        tags: ["design", "frontend"],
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

export default function ServicesPageClient() {
    const [query, setQuery] = React.useState("");
    const [active, setActive] = React.useState(ALL);

    return (
        <div className="relative z-20 container mx-auto px-5 md:px-12 lg:px-24 mt-28 md:mt-24">
            <Service />
        </div>
    );
}
