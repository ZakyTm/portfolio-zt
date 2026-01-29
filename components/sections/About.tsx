"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { GraduationCap, FileText, Award } from "lucide-react";
import InteractiveAlgeriaMap from "@/components/svg/InteractiveAlgeriaMap";

const highlights = [
    {
        icon: GraduationCap,
        title: "Master's in IT",
        description: "University of Boumerdes, 2025"
    },
    {
        icon: FileText,
        title: "Anomaly Detection",
        description: "Autoencoder-based ML System"
    },
    {
        icon: Award,
        title: "88.5% AUC-ROC",
        description: "Thesis Model Performance"
    }
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".about-text",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    }
                }
            );

            gsap.fromTo(
                ".highlight-card",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    delay: 0.3,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 60%",
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} className="py-32 relative overflow-hidden">

            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background pointer-events-none" />
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="about-text text-primary font-medium tracking-widest uppercase mb-4 text-sm">About Me</p>
                    <h2 className="about-text text-4xl md:text-6xl font-serif font-bold mb-6">
                        Building <span className="italic text-primary">Intelligent</span> Systems
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Interactive Map */}
                    <div className="relative order-2 lg:order-1">
                        <div className="relative max-w-[500px] mx-auto">
                            {/* Glowing border */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-xl" />

                            {/* Main container */}
                            <div className="relative rounded-3xl border border-white/10 bg-card/50 backdrop-blur-sm p-6 overflow-hidden">
                                <InteractiveAlgeriaMap />
                            </div>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="order-1 lg:order-2">
                        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-10">
                            <p className="about-text">
                                I'm a <span className="text-foreground font-medium">Data Scientist</span> and
                                <span className="text-foreground font-medium"> Full-Stack Developer</span> building
                                <span className="text-primary"> web applications</span> and
                                <span className="text-primary"> automation workflows</span>.
                            </p>
                            <p className="about-text">
                                Master's graduate in Information Technology with hands-on experience in
                                <span className="text-foreground"> deep learning</span>,
                                <span className="text-foreground"> autoencoder-based anomaly detection</span>, and
                                end-to-end software development.
                            </p>
                            <p className="about-text">
                                Passionate about building <span className="text-primary">SaaS products</span>,
                                <span className="text-primary"> n8n automation workflows</span>, and solving real problems
                                for Algerian businesses through technology.
                            </p>
                        </div>

                        {/* Highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {highlights.map((item, i) => (
                                <div
                                    key={i}
                                    className="highlight-card p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-primary/30 hover:bg-white/10 transition-all duration-300 group"
                                >
                                    <item.icon
                                        size={24}
                                        className="text-primary mb-3 group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
