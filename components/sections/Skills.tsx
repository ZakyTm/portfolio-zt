"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Brain, Code2, Mic, Workflow } from "lucide-react";

interface SkillCategory {
    icon: React.ElementType;
    title: string;
    color: string;
    skills: string[];
}

const skillCategories: SkillCategory[] = [
    {
        icon: Brain,
        title: "Machine Learning & AI",
        color: "primary",
        skills: [
            "TensorFlow",
            "PyTorch",
            "Scikit-learn",
            "Deep Autoencoders",
            "SHAP",
            "UMAP",
            "Isolation Forest",
            "K-means"
        ]
    },
    {
        icon: Code2,
        title: "Software Development",
        color: "accent",
        skills: [
            "Python",
            "JavaScript",
            "TypeScript",
            "Java",
            "React",
            "Next.js",
            "Vite",
            "FastAPI",
            "PostgreSQL",
            "MySQL",
            "Docker",
            "Git"
        ]
    },
    {
        icon: Workflow,
        title: "Automation & DevOps",
        color: "accent",
        skills: [
            "n8n Workflows",
            "Landing Pages",
            "CI/CD",
            "Docker",
            "Vercel",
            "Netlify"
        ]
    },
    {
        icon: Mic,
        title: "Voice AI",
        color: "primary",
        skills: [
            "LiveKit",
            "OpenAI API",
            "STT/TTS",
            "VAD",
            "Real-time Communication"
        ]
    }
];

export default function Skills() {
    const sectionRef = useRef<HTMLElement>(null);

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
        <section id="skills" ref={sectionRef} className="py-24 border-t border-white/5 bg-background relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] rounded-full opacity-30 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">Skills</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold">
                        Technologies & <span className="italic text-primary">Tools</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {skillCategories.map((category, i) => (
                        <div
                            key={i}
                            className="skill-category p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
                        >
                            <div className={`inline-flex p-3 rounded-xl mb-4 ${category.color === "primary"
                                ? "bg-primary/10 text-primary"
                                : "bg-accent/10 text-accent"
                                }`}>
                                <category.icon size={24} />
                            </div>

                            <h3 className="text-xl font-bold mb-4">{category.title}</h3>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className={`px-3 py-1.5 rounded-full text-sm border ${category.color === "primary"
                                            ? "bg-primary/5 border-primary/20 text-primary/80 hover:bg-primary/10"
                                            : "bg-accent/5 border-accent/20 text-accent/80 hover:bg-accent/10"
                                            } transition-colors cursor-default`}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
