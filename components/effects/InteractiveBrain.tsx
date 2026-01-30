"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import BrainSVG, { BrainRegion } from "@/components/svg/BrainSVG";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

interface TooltipData {
    x: number;
    y: number;
    region: BrainRegion | null;
    visible: boolean;
}

type BrainRegionData = Record<string, { title: string; skill: string; desc: string }>;

// Tooltip Portal Component - Renders outside the main DOM hierarchy
function TooltipPortal({ tooltip, brainRegions }: { tooltip: TooltipData; brainRegions: BrainRegionData }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !tooltip.visible || !tooltip.region) return null;

    const data = brainRegions[tooltip.region];
    if (!data) return null;

    return createPortal(
        <div
            className="fixed pointer-events-none z-[99999] transition-all duration-200 ease-out"
            style={{
                left: tooltip.x,
                top: tooltip.y - 20,
                transform: "translate(-50%, -100%)"
            }}
        >
            <div className="bg-black/90 backdrop-blur-md border border-violet-500/50 p-4 rounded-xl shadow-[0_0_30px_rgba(139,92,246,0.3)] min-w-[220px] text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                    <span className="text-violet-400 text-xs font-bold uppercase tracking-wider">
                        {data.title}
                    </span>
                </div>
                <div className="text-white font-bold text-lg mb-1 leading-tight">
                    {data.skill}
                </div>
                <div className="text-gray-400 text-xs">
                    {data.desc}
                </div>
            </div>
        </div>,
        document.body
    );
}

export default function InteractiveBrain() {
    const [activeRegion, setActiveRegion] = useState<BrainRegion | null>(null);
    const [tooltip, setTooltip] = useState<TooltipData>({ x: 0, y: 0, region: null, visible: false });
    const containerRef = useRef<HTMLDivElement>(null);
    const brainRef = useRef<HTMLDivElement>(null);

    // Mouse movement for 3D tilt effect
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!brainRef.current) return;

        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // Gentle 3D tilt
        const xPos = (clientX / innerWidth - 0.5) * 15;
        const yPos = (clientY / innerHeight - 0.5) * 15;

        brainRef.current.style.transform = `perspective(1000px) rotateY(${xPos}deg) rotateX(${-yPos}deg)`;

        // Update tooltip position if visible
        if (tooltip.visible) {
            setTooltip(prev => ({
                ...prev,
                x: clientX,
                y: clientY
            }));
        }
    };

    const handleRegionHover = (region: BrainRegion | null, e: React.MouseEvent) => {
        setActiveRegion(region);
        if (region) {
            setTooltip({
                x: e.clientX,
                y: e.clientY,
                region,
                visible: true
            });
        } else {
            setTooltip(prev => ({ ...prev, visible: false }));
        }
    };

    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth"
        });
    };

    const { language } = useLanguage();
    const content = getContent(language);
    const { hero, brainRegions, brainUI } = content;

    return (
        <>
            <TooltipPortal tooltip={tooltip} brainRegions={brainRegions} />

            <div
                ref={containerRef}
                className="relative h-screen w-full overflow-hidden bg-background flex items-center justify-center"
                onMouseMove={handleMouseMove}
            >
                {/* Background Particles/Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background" />

                {/* 3D Container for Brain */}
                <div
                    ref={brainRef}
                    className="relative w-full max-w-3xl aspect-[1.4] transition-transform duration-100 ease-out z-10 p-8"
                >
                    <BrainSVG
                        onRegionHover={handleRegionHover}
                        activeRegion={activeRegion}
                    />
                </div>

                {/* Text Overlay - Top */}
                <div className="absolute top-24 left-0 right-0 text-center pointer-events-none z-20 px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
                        <span className="bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
                            {hero.name.split(" ")[0]}
                        </span>{" "}
                        {hero.name.split(" ")[1]}
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground">
                        {brainUI.heading}
                    </p>
                </div>

                {/* Instruction */}
                <div className="absolute bottom-32 left-0 right-0 text-center pointer-events-none opacity-60">
                    <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
                        <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
                        {brainUI.instruction}
                    </p>
                </div>

                {/* CTA Button */}
                <div className="absolute bottom-12 left-0 right-0 flex justify-center z-20">
                    <button
                        onClick={scrollToContent}
                        className="group relative px-8 py-3 rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
                    >
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full group-hover:bg-white/10 transition-colors" />
                        <span className="relative text-white/90 font-medium flex items-center gap-2">
                            {brainUI.cta}
                            <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
        </>
    );
}
