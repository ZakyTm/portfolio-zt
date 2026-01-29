"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { staggerReveal } from "@/lib/animations/gsapAnimations";
import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Fraud Detection System",
        description: "End-to-end ML pipeline for telecommunications fraud detection using Deep Autoencoders. Achieved 88.5% AUC-ROC with 26 engineered features.",
        tags: ["Python", "TensorFlow", "FastAPI", "React", "SHAP"],
        category: "Machine Learning",
        link: "#",
        github: "#",
    },
    {
        id: 2,
        title: "IssersTools E-commerce",
        description: "Complete e-commerce platform for industrial tools with real-time inventory, secure checkout, and nationwide delivery across 58 wilayas.",
        tags: ["React", "Supabase", "Vite", "Tailwind"],
        category: "Full-Stack",
        link: "https://issertools.com",
        github: "#",
    },
    {
        id: 3,
        title: "AI Voice Agent",
        description: "Intelligent voice assistant for English learning and public speaking improvement using OpenAI, LiveKit, and real-time STT/TTS.",
        tags: ["LiveKit", "OpenAI API", "Python", "VAD"],
        category: "Voice AI",
        link: "#",
        github: "#",
    },
    {
        id: 4,
        title: "Flutter App Portfolio",
        description: "Collection of mobile apps including weather app, habit tracker with heatmap analytics, and note-taking app with sync.",
        tags: ["Flutter", "Dart", "Firebase", "REST APIs"],
        category: "Mobile",
        link: "#",
        github: "https://github.com/ZakyTm",
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            staggerReveal(".project-card", 0.5);
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="work" ref={sectionRef} className="py-24 bg-secondary/20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">Portfolio</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        Selected <span className="italic text-primary">Work</span>
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto">
                        From ML pipelines to production web apps — here are some projects I'm proud of.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} className="project-card opacity-0 h-full">
                            <div className="flex flex-col h-full">
                                {/* Category Badge */}
                                <div className="mb-4">
                                    <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold mb-3 text-foreground">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted-foreground border border-white/10">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex gap-3 mt-auto pt-4 border-t border-white/10">
                                    {project.link !== "#" && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-sm text-primary hover:underline"
                                        >
                                            <ExternalLink size={14} /> Live Demo
                                        </a>
                                    )}
                                    {project.github !== "#" && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                                        >
                                            <Github size={14} /> GitHub
                                        </a>
                                    )}
                                </div>
                            </div>
                        </ProjectCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
