"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Brain, Code2, Mic, Workflow } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

interface SkillCategory {
    icon: React.ElementType;
    title: string;
    color: string;
    skills: string[];
}

// Mapped structure to preserve icons and layout colors
// Data is now fetched from content.ts
// We use a mapping array to associate icons/colors with the index of the category from content
const categoryConfig = [
    {
        icon: Brain,
        color: "primary",
    },
    {
        icon: Code2,
        color: "accent",
    },
    {
        icon: Workflow,
        color: "accent",
    },
    {
        icon: Mic,
        color: "primary",
    }
];

export default function Skills() {
    const sectionRef = useRef<HTMLElement>(null);
    const { language } = useLanguage();
    const content = getContent(language);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".skill-category",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={sectionRef} className="py-24 border-t border-border/40 bg-background relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] rounded-full opacity-30 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">{content.skills.subtitle}</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold">
                        {content.skills.title}
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {content.skillCategories.map((category, i) => {
                        const config = categoryConfig[i] || { icon: Brain, color: "primary" };
                        const Icon = config.icon;

                        return (
                            <div
                                key={i}
                                className="skill-category p-6 rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
                            >
                                <div className={`inline-flex p-3 rounded-xl mb-4 ${config.color === "primary"
                                    ? "bg-primary/10 text-primary"
                                    : "bg-accent/10 text-accent"
                                    }`}>
                                    <Icon size={24} />
                                </div>

                                <h3 className="text-xl font-bold mb-4">{category.title}</h3>

                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className={`px-3 py-1.5 rounded-full text-sm border ${config.color === "primary"
                                                ? "bg-primary/5 border-primary/20 text-primary/80 hover:bg-primary/10"
                                                : "bg-accent/5 border-accent/20 text-accent/80 hover:bg-accent/10"
                                                } transition-colors cursor-default`}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
