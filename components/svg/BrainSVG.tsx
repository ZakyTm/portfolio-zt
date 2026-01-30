"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export type BrainRegion = "frontal" | "parietal" | "temporal" | "occipital" | "cerebellum" | "stem";

interface BrainSVGProps {
    onRegionHover: (region: BrainRegion | null, e: React.MouseEvent) => void;
    activeRegion: BrainRegion | null;
}

export default function BrainSVG({ onRegionHover, activeRegion }: BrainSVGProps) {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        // Initial entrance animation - draw paths using stroke-dasharray
        const paths = svgRef.current.querySelectorAll("path");

        // Setup initial state for draw animation
        paths.forEach(path => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = `${length}`;
            path.style.strokeDashoffset = `${length}`;
            path.style.opacity = "1";
        });

        gsap.to(paths, {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 2,
            stagger: 0.1,
            ease: "power2.out",
            onComplete: () => {
                paths.forEach(path => {
                    path.style.strokeDasharray = "";
                    path.style.strokeDashoffset = "";
                });
            }
        });
    }, []);

    const getRegionStyle = (region: BrainRegion) => {
        const isActive = activeRegion === region;
        return {
            fill: isActive ? "#8b5cf6" : "rgba(30, 30, 40, 0.4)",
            stroke: isActive ? "#a78bfa" : "#4c1d95",
            strokeWidth: isActive ? 3 : 1.5,
            filter: isActive ? "url(#glow)" : "none",
            transition: "all 0.3s ease-out",
            cursor: "pointer"
        };
    };

    return (
        <svg
            ref={svgRef}
            viewBox="0 0 800 600"
            className="w-full h-full drop-shadow-2xl"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            {/* Frontal Lobe */}
            <path
                d="M 220,320
                   C 180,250 200,150 280,100
                   C 340,60 420,70 450,110
                   C 455,160 440,240 430,260
                   C 380,290 300,300 220,320 Z"
                style={getRegionStyle("frontal")}
                onMouseEnter={(e) => onRegionHover("frontal", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />

            {/* Parietal Lobe */}
            <path
                d="M 450,110
                   C 500,80 580,90 620,130
                   C 650,160 660,200 650,230
                   C 600,240 540,260 540,260
                   L 430,260
                   C 440,240 455,160 450,110 Z"
                style={getRegionStyle("parietal")}
                onMouseEnter={(e) => onRegionHover("parietal", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />

            {/* Occipital Lobe */}
            <path
                d="M 650,230
                   C 680,260 690,300 680,340
                   C 660,380 620,400 600,390
                   C 590,350 540,320 540,260
                   C 600,240 650,230 650,230 Z"
                style={getRegionStyle("occipital")}
                onMouseEnter={(e) => onRegionHover("occipital", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />

            {/* Temporal Lobe */}
            <path
                d="M 220,320
                   C 250,420 380,460 460,440
                   C 520,420 560,360 540,260
                   C 540,260 480,270 430,260
                   C 380,290 300,300 220,320 Z"
                style={getRegionStyle("temporal")}
                onMouseEnter={(e) => onRegionHover("temporal", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />

            {/* Cerebellum */}
            <path
                d="M 460,440
                   C 480,500 580,520 630,470
                   C 660,430 640,400 600,390
                   C 550,400 500,380 460,440 Z"
                style={getRegionStyle("cerebellum")}
                onMouseEnter={(e) => onRegionHover("cerebellum", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />

            {/* Brain Stem */}
            <path
                d="M 380,450
                   C 380,450 400,550 400,580
                   C 410,590 440,590 450,580
                   C 450,550 460,500 460,440
                   C 420,460 400,450 380,450 Z"
                style={getRegionStyle("stem")}
                onMouseEnter={(e) => onRegionHover("stem", e)}
                onMouseLeave={(e) => onRegionHover(null, e)}
            />
        </svg>
    );
}
