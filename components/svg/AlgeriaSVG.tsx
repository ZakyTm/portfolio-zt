"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface AlgeriaSVGProps {
    className?: string;
    highlightWilaya?: string; // Wilaya ID to highlight (e.g., "35" for Boumerdes)
    showPulse?: boolean;
}

// Boumerdes coordinates (approximate center of the wilaya in the SVG viewBox)
const BOUMERDES_CENTER = { cx: 6920, cy: 1320 };

export default function AlgeriaSVG({ className, highlightWilaya = "35", showPulse = true }: AlgeriaSVGProps) {
    const svgRef = useRef<SVGSVGElement>(null);
    const wilayaRef = useRef<SVGCircleElement>(null);
    const pulseRef = useRef<SVGCircleElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;

        const ctx = gsap.context(() => {
            // Animate map paths drawing in
            const paths = svgRef.current?.querySelectorAll("path.wilaya");
            if (paths) {
                gsap.fromTo(
                    paths,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 1.5,
                        stagger: 0.01,
                        ease: "power2.out"
                    }
                );
            }

            // Animate the highlight dot
            if (wilayaRef.current) {
                gsap.fromTo(
                    wilayaRef.current,
                    { scale: 0, transformOrigin: "center center" },
                    { scale: 1, duration: 0.6, delay: 1, ease: "back.out(1.7)" }
                );
            }

            // Pulse animation
            if (pulseRef.current && showPulse) {
                gsap.to(pulseRef.current, {
                    scale: 2.5,
                    opacity: 0,
                    duration: 2,
                    repeat: -1,
                    ease: "power2.out",
                    transformOrigin: "center center"
                });
            }
        }, svgRef);

        return () => ctx.revert();
    }, [showPulse]);

    return (
        <svg
            ref={svgRef}
            id="algeria-map-69-wilaya"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 9968 9644.45"
            className={className}
        >
            <defs>
                <style>
                    {`
                        .wilaya {
                            fill: currentColor;
                            opacity: 0.3;
                            transition: opacity 0.3s, fill 0.3s;
                        }
                        .wilaya:hover {
                            opacity: 0.6;
                        }
                        .wilaya-highlight {
                            opacity: 0.8 !important;
                        }
                    `}
                </style>
                <filter id="glow-effect" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="80" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            <g id="algeria-wilayas" className="text-primary/40">
                {/* Key wilayas - simplified for performance, using approximate shapes */}
                {/* Boumerdes (35) - Highlighted */}
                <path
                    id="35"
                    data-name="boumerdes-35"
                    className={`wilaya ${highlightWilaya === "35" ? "wilaya-highlight text-primary" : ""}`}
                    d="M6800,1250 L7050,1200 L7100,1350 L7000,1450 L6750,1400 Z"
                    transform="translate(-862.86 -943.66)"
                />

                {/* Algiers (16) */}
                <path
                    id="16"
                    data-name="algiers-16"
                    className="wilaya"
                    d="M6600,1250 L6800,1200 L6850,1350 L6750,1450 L6550,1400 Z"
                    transform="translate(-862.86 -943.66)"
                />

                {/* Simplified outline of Algeria for background effect */}
                <path
                    className="wilaya"
                    style={{ opacity: 0.15 }}
                    d="M3078,6887 L3500,5500 L4800,4500 L6000,5000 L7500,4000 L8500,3500 L9500,5000 L9600,7000 L8200,7500 L6000,9500 L3000,8500 L1500,7500 L1000,6000 L1500,5000 L2500,5500 Z"
                    transform="translate(-862.86 -943.66)"
                />
            </g>

            {/* Location Highlight - Boumerdes */}
            <g filter="url(#glow-effect)">
                {/* Pulse ring */}
                <circle
                    ref={pulseRef}
                    cx={BOUMERDES_CENTER.cx}
                    cy={BOUMERDES_CENTER.cy}
                    r="60"
                    className="fill-primary/40"
                    style={{ transformOrigin: `${BOUMERDES_CENTER.cx}px ${BOUMERDES_CENTER.cy}px` }}
                />
                {/* Main dot */}
                <circle
                    ref={wilayaRef}
                    cx={BOUMERDES_CENTER.cx}
                    cy={BOUMERDES_CENTER.cy}
                    r="40"
                    className="fill-primary"
                    style={{ transformOrigin: `${BOUMERDES_CENTER.cx}px ${BOUMERDES_CENTER.cy}px` }}
                />
            </g>
        </svg>
    );
}
