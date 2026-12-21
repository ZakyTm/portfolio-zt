"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

// Wilaya client data - customize with your actual client counts
const clientData: Record<string, { name: string; clients: number }> = {
    "16": { name: "Alger", clients: 2 },
    "35": { name: "Boumerdes", clients: 3 },
    "42": { name: "Tipaza", clients: 1 },
    "09": { name: "Blida", clients: 1 },
    // Add more wilayas as needed
};

// Your residence wilayas (highlighted in red)
const residenceWilayas = ["16", "35", "42"]; // Algiers, Boumerdes, Tipaza

interface TooltipData {
    x: number;
    y: number;
    name: string;
    clients: number;
    visible: boolean;
}

// Tooltip portal component
function TooltipPortal({ tooltip }: { tooltip: TooltipData }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || !tooltip.visible) return null;

    return createPortal(
        <div
            className="fixed pointer-events-none px-3 py-2 rounded-lg bg-popover/95 border border-border/60 backdrop-blur-sm shadow-2xl"
            style={{
                left: tooltip.x,
                top: tooltip.y - 60,
                zIndex: 99999,
                transform: "translateX(-50%)",
            }}
        >
            <p className="text-popover-foreground font-medium text-sm whitespace-nowrap">{tooltip.name}</p>
            <p className="text-primary text-xs">
                {tooltip.clients > 0
                    ? `${tooltip.clients} client${tooltip.clients > 1 ? "s" : ""}`
                    : "No clients yet"}
            </p>
        </div>,
        document.body
    );
}

export default function InteractiveAlgeriaMap() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [tooltip, setTooltip] = useState<TooltipData>({
        x: 0,
        y: 0,
        name: "",
        clients: 0,
        visible: false,
    });
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load and modify the SVG
        fetch("/algeria-69-wilayas.svg")
            .then((res) => res.text())
            .then((svgText) => {
                if (!containerRef.current) return;

                // Parse the SVG
                const parser = new DOMParser();
                const doc = parser.parseFromString(svgText, "image/svg+xml");
                const svg = doc.querySelector("svg");

                if (!svg) return;

                // Style all paths
                const paths = svg.querySelectorAll("path");
                paths.forEach((path) => {
                    const id = path.getAttribute("id");
                    const latinName = path.getAttribute("data-name-latin") || "";

                    // Base styling
                    path.style.transition = "all 0.3s ease";
                    path.style.cursor = "pointer";
                    path.style.stroke = "rgba(148, 163, 184, 0.35)";
                    path.style.strokeWidth = "2";

                    // Determine fill color
                    if (id && residenceWilayas.includes(id)) {
                        // Blue accent for residence wilayas
                        path.style.fill = "rgba(59, 130, 246, 0.85)"; // accent blue
                    } else if (id && clientData[id]) {
                        // Gradient based on client count
                        const clients = clientData[id].clients;
                        const intensity = Math.min(clients / 15, 1);
                        path.style.fill = `rgba(56, 189, 248, ${0.3 + intensity * 0.5})`; // cyan with intensity
                    } else {
                        // Default gray
                        path.style.fill = "rgba(100, 116, 139, 0.3)";
                    }

                    // Hover events
                    path.addEventListener("mouseenter", (e) => {
                        const target = e.target as SVGPathElement;
                        const pathId = target.getAttribute("id");
                        const pathLatinName = target.getAttribute("data-name-latin") || "Unknown";

                        // Highlight on hover
                        if (pathId && residenceWilayas.includes(pathId)) {
                            target.style.fill = "rgba(59, 130, 246, 1)";
                        } else {
                            target.style.fill = "rgba(56, 189, 248, 0.85)";
                        }
                        target.style.stroke = "rgba(56, 189, 248, 0.9)";
                        target.style.strokeWidth = "3";

                        // Show tooltip with viewport coordinates
                        const clientInfo = pathId && clientData[pathId];
                        const name = clientInfo ? clientInfo.name : pathLatinName;
                        const clients = clientInfo ? clientInfo.clients : 0;

                        setTooltip({
                            x: e.clientX,
                            y: e.clientY,
                            name,
                            clients,
                            visible: true,
                        });
                    });

                    path.addEventListener("mousemove", (e) => {
                        setTooltip((prev) => ({
                            ...prev,
                            x: e.clientX,
                            y: e.clientY,
                        }));
                    });

                    path.addEventListener("mouseleave", (e) => {
                        const target = e.target as SVGPathElement;
                        const pathId = target.getAttribute("id");

                        // Reset to original colors
                        if (pathId && residenceWilayas.includes(pathId)) {
                            target.style.fill = "rgba(59, 130, 246, 0.85)";
                        } else if (pathId && clientData[pathId]) {
                            const clients = clientData[pathId].clients;
                            const intensity = Math.min(clients / 15, 1);
                            target.style.fill = `rgba(56, 189, 248, ${0.3 + intensity * 0.5})`;
                        } else {
                            target.style.fill = "rgba(100, 116, 139, 0.3)";
                        }
                        target.style.stroke = "rgba(148, 163, 184, 0.35)";
                        target.style.strokeWidth = "2";

                        setTooltip((prev) => ({ ...prev, visible: false }));
                    });
                });

                // Insert SVG into container
                containerRef.current.innerHTML = "";
                containerRef.current.appendChild(svg);

                // Animate entrance
                gsap.fromTo(
                    paths,
                    { opacity: 0, scale: 0.95 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.01,
                        ease: "power2.out",
                    }
                );

                setIsLoaded(true);
            });
    }, []);

    return (
        <>
            {/* Tooltip Portal - renders at body level */}
            <TooltipPortal tooltip={tooltip} />

            <div className="relative w-full max-w-2xl mx-auto">
                {/* Map Container */}
                <div
                    ref={containerRef}
                    className="w-full aspect-square [&>svg]:w-full [&>svg]:h-full"
                />

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-accent" />
                        <span className="text-muted-foreground">My Location</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-primary" />
                        <span className="text-muted-foreground">Clients</span>
                    </div>
                </div>
            </div>
        </>
    );
}
