"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent, type ExperienceItem } from "@/lib/content";
import { cn } from "@/lib/utils";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Experience() {
    const sectionRef = useRef<HTMLElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const timelineContainerRef = useRef<HTMLDivElement>(null);

    const { language } = useLanguage();
    const content = getContent(language);
    const { experienceItems: experience, experience: experienceTitles } = content;

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Timeline items animation - alternate from left and right
            gsap.fromTo(
                ".timeline-item-left",
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.3,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );

            gsap.fromTo(
                ".timeline-item-right",
                { x: 50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.3,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );

            // Scroll progress bar animation
            if (progressRef.current && timelineContainerRef.current) {
                gsap.fromTo(
                    progressRef.current,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: timelineContainerRef.current,
                            start: "top 60%",
                            end: "bottom 40%",
                            scrub: 0.5,
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="experience" ref={sectionRef} className="py-24 bg-card/30 relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">{experienceTitles.subtitle}</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold">
                        {experienceTitles.title}
                    </h2>
                </div>

                {/* Zigzag Timeline */}
                <div ref={timelineContainerRef} className="max-w-5xl mx-auto relative">
                    {/* Center line - visible on md+ screens */}
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-border/60 rounded-full" />

                    {/* Progress bar overlay */}
                    <div
                        ref={progressRef}
                        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] rounded-full origin-top bg-gradient-to-b from-primary via-primary/80 to-accent"
                        style={{ transformOrigin: "top center" }}
                    />

                    {/* Mobile: left line */}
                    <div className="md:hidden absolute left-6 top-0 bottom-0 w-[2px] bg-border/60 rounded-full" />

                    <div className="space-y-12">
                        {experience.map((item: ExperienceItem, i: number) => {
                            const isLeft = i % 2 === 0;

                            return (
                                <div
                                    key={i}
                                    className={cn(
                                        "relative",
                                        isLeft ? "timeline-item-left" : "timeline-item-right",
                                        // Mobile: always left-aligned with padding
                                        "pl-16 md:pl-0",
                                        // Desktop: zigzag layout
                                        "md:grid md:grid-cols-2 md:gap-8",
                                        // Start invisible for GSAP animation
                                        "opacity-0"
                                    )}
                                >
                                    {/* Mobile icon */}
                                    <div className={cn(
                                        "md:hidden absolute left-0 p-3 rounded-xl border z-10",
                                        item.type === "work"
                                            ? "bg-primary/10 border-primary/30 text-primary"
                                            : "bg-accent/10 border-accent/30 text-accent"
                                    )}>
                                        {item.type === "work" ? <Briefcase size={18} /> : <GraduationCap size={18} />}
                                    </div>

                                    {/* Desktop center icon */}
                                    <div className={cn(
                                        "hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 p-3 rounded-xl border z-10",
                                        item.type === "work"
                                            ? "bg-background border-primary/50 text-primary"
                                            : "bg-background border-accent/50 text-accent"
                                    )}>
                                        {item.type === "work" ? <Briefcase size={18} /> : <GraduationCap size={18} />}
                                    </div>

                                    {/* Content card */}
                                    <div className={cn(
                                        isLeft ? "md:pr-12 md:text-right" : "md:order-2 md:pl-12"
                                    )}>
                                        <div className={cn(
                                            "p-6 rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm hover:border-border transition-all duration-300",
                                            "hover:bg-card/80"
                                        )}>
                                            <div className={cn(
                                                "flex flex-wrap items-center gap-3 mb-2",
                                                isLeft ? "md:justify-end" : ""
                                            )}>
                                                <span className={cn(
                                                    "text-xs px-2 py-1 rounded-full",
                                                    item.type === "work"
                                                        ? "bg-primary/10 text-primary"
                                                        : "bg-accent/10 text-accent"
                                                )}>
                                                    {item.type === "work" ? "Work" : "Education"}
                                                </span>
                                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Calendar size={12} /> {item.period}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                                            <p className="text-primary font-medium mb-2">{item.organization}</p>
                                            <p className="text-muted-foreground text-sm mb-3">{item.description}</p>

                                            {item.highlights && (
                                                <ul className={cn(
                                                    "space-y-1",
                                                    isLeft ? "md:text-right" : ""
                                                )}>
                                                    {item.highlights.map((h: string, j: number) => (
                                                        <li key={j} className={cn(
                                                            "text-sm text-muted-foreground/80 flex items-start gap-2",
                                                            isLeft ? "md:flex-row-reverse" : ""
                                                        )}>
                                                            <span className="text-primary mt-1">▸</span> {h}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>

                                    {/* Empty spacer for the other side on desktop */}
                                    <div className={cn(
                                        "hidden md:block",
                                        isLeft ? "" : "md:order-1"
                                    )} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
