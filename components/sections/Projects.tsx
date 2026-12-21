"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { staggerReveal } from "@/lib/animations/gsapAnimations";
import { ExternalLink, Github } from "lucide-react";

// Projects are now fetched dynamically from content.ts

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

// ... projects array remains static for now

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const { language } = useLanguage();
    const content = getContent(language);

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
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">{content.projects.subtitle}</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        {content.projects.title}
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto">
                        From ML pipelines to production web apps — here are some projects I&apos;m proud of.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {content.projectsItems?.map((project, i) => (
                        <ProjectCard
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            category={project.category}
                            link={project.link}
                            github={project.github}
                            index={i}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
