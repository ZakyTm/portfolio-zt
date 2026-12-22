"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { Github, Linkedin, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";
import TypewriterText from "@/components/effects/TypewriterText";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { language } = useLanguage();
    const content = getContent(language);
    const { hero, social } = content;
    const longestTitle = hero.animatedTitles.reduce(
        (longest, title) => (title.length > longest.length ? title : longest),
        ""
    );

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Create a master timeline for orchestrated animations
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // Profile image pops in
            if (hero.showProfileImage) {
                tl.fromTo(
                    ".hero-profile",
                    { scale: 0, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }
                );
            }

            // Greeting text slides in from left
            tl.fromTo(
                ".hero-greeting",
                { x: -100, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.8 },
                hero.showProfileImage ? "-=0.4" : "0"
            );

            // Name container reveal
            tl.fromTo(
                ".hero-name-container",
                {
                    y: 100,
                    opacity: 0,
                    clipPath: "inset(100% 0 0 0)"
                },
                {
                    y: 0,
                    opacity: 1,
                    clipPath: "inset(0% 0 0 0)",
                    duration: 1,
                    ease: "power4.out"
                },
                "-=0.5"
            );

            // Description fade in
            tl.fromTo(
                ".hero-description",
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8 },
                "-=0.3"
            );

            // CTA buttons pop in
            tl.fromTo(
                ".hero-button",
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: "back.out(1.7)"
                },
                "-=0.4"
            );

            // Social links slide in from bottom
            tl.fromTo(
                ".hero-social",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.1
                },
                "-=0.3"
            );

            // Horizon glow pulse
            tl.fromTo(
                ".hero-glow",
                { opacity: 0 },
                { opacity: 1, duration: 1 },
                "-=0.5"
            );

            // Subtle pulse on CTA
            gsap.to(".hero-button-primary", {
                boxShadow: "0 0 30px rgba(56, 189, 248, 0.35)",
                duration: 1.5,
                ease: "power1.inOut",
                repeat: -1,
                yoyo: true,
                delay: 2
            });

        }, containerRef);

        return () => ctx.revert();
    }, [hero.showProfileImage]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
        >
            {/* Abstract background gradient */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">

                {/* Profile Image - Large and prominent */}
                {hero.showProfileImage && hero.profileImage && (
                    <div className="hero-profile mb-8 opacity-0">
                        <div className="relative w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
                            <Image
                                src={hero.profileImage}
                                alt={hero.name}
                                fill
                                sizes="(max-width: 768px) 144px, (max-width: 1024px) 176px, 208px"
                                className="object-cover"
                                priority
                            />
                        </div>
                        {/* Location badge */}
                        <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
                            <span className="text-sm font-bold text-primary">{hero.locationBadge}</span>
                            <span className="text-sm font-medium uppercase tracking-wider">
                                Lives in {hero.location}
                            </span>
                        </div>
                    </div>
                )}

                {/* Text Content */}
                <div className="z-10 max-w-4xl">
                    <p className="hero-greeting text-lg md:text-xl font-medium text-primary mb-4 tracking-wide uppercase opacity-0">
                        Hello, I&apos;m
                    </p>

                    {/* Animated Title with Typewriter Effect.
                        The invisible spacer holds the height of the longest title in
                        the same grid cell, so the layout never shifts while text is
                        being typed or deleted. */}
                    <h1 className="hero-name-container text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-6 opacity-0">
                        <span className="grid">
                            <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                                {longestTitle}
                            </span>
                            <TypewriterText
                                titles={hero.animatedTitles}
                                className="col-start-1 row-start-1 self-start justify-self-center block text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/50"
                                typingSpeed={70}
                                deletingSpeed={40}
                                pauseDuration={1200}
                            />
                        </span>
                    </h1>

                    <p className="hero-description text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed opacity-0">
                        {hero.description.split("full-stack applications").map((part, i) =>
                            i === 0 ? (
                                <span key={i}>
                                    {part}
                                    <span className="text-primary">full-stack applications</span>
                                </span>
                            ) : part.split("automation workflows").map((subPart, j) =>
                                j === 0 ? (
                                    <span key={`${i}-${j}`}>
                                        {subPart}
                                        <span className="text-primary">automation workflows</span>
                                    </span>
                                ) : subPart
                            )
                        )}
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href={hero.primaryCta.href}
                            className={cn(
                                "hero-button hero-button-primary px-8 py-4 rounded-full bg-foreground text-background font-medium opacity-0",
                                "hover:scale-105 transition-transform duration-200 active:scale-95",
                                "shadow-lg shadow-white/10 flex items-center gap-2"
                            )}
                        >
                            {hero.primaryCta.text} <ArrowRight size={18} />
                        </Link>
                        <Link
                            href={hero.secondaryCta.href}
                            className={cn(
                                "hero-button px-8 py-4 rounded-full border border-border bg-background/50 backdrop-blur-sm text-foreground font-medium opacity-0",
                                "hover:bg-secondary/50 transition-colors duration-200"
                            )}
                        >
                            {hero.secondaryCta.text}
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-4 mt-8">
                        <a
                            href={social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social p-3 rounded-full border border-border/60 bg-card/60 text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 opacity-0"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href={social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-social p-3 rounded-full border border-border/60 bg-card/60 text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 opacity-0"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Horizon Glow Effect */}
            <div className="hero-glow absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-primary/10 to-transparent pointer-events-none opacity-0" />
            <div className="hero-glow absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm opacity-0" />

        </section>
    );
}
