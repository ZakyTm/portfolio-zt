"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import BrainSVG, { BRAIN_REGIONS, type BrainRegion } from "@/components/svg/BrainSVG";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

type BrainRegionData = Record<string, { title: string; skill: string; desc: string }>;

interface TooltipData {
    x: number;
    y: number;
    region: BrainRegion | null;
    visible: boolean;
}

function usePrefersReducedMotion() {
    const [reduced, setReduced] = useState(false);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    return reduced;
}

function useIsCompact() {
    const [compact, setCompact] = useState(false);

    useEffect(() => {
        const query = window.matchMedia("(max-width: 767px)");
        const update = () => setCompact(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    return compact;
}

function TooltipPortal({
    tooltip,
    data,
}: {
    tooltip: TooltipData;
    data: { title: string; skill: string; desc: string } | null;
}) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted || !tooltip.visible || !data) return null;

    const width = window.innerWidth;
    const margin = 132;
    const left = Math.min(Math.max(tooltip.x, margin), width - margin);
    const flipBelow = tooltip.y < 200;

    return createPortal(
        <div
            className="pointer-events-none fixed z-[9999] w-[248px]"
            style={{
                left,
                top: tooltip.y,
                transform: flipBelow ? "translate(-50%, 22px)" : "translate(-50%, calc(-100% - 18px))",
            }}
        >
            <div className="rounded-xl border border-primary/40 bg-popover/95 p-4 shadow-[0_0_36px_hsl(var(--primary)/0.22)] backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {data.title}
                    </span>
                </div>
                <div className="mb-1 text-base font-semibold leading-tight text-foreground">
                    {data.skill}
                </div>
                <div className="text-xs leading-relaxed text-muted-foreground">{data.desc}</div>
            </div>
        </div>,
        document.body
    );
}

export default function InteractiveBrain() {
    const [activeRegion, setActiveRegion] = useState<BrainRegion | null>(null);
    const [tooltip, setTooltip] = useState<TooltipData>({ x: 0, y: 0, region: null, visible: false });

    const sectionRef = useRef<HTMLDivElement>(null);
    const tiltRef = useRef<HTMLDivElement>(null);
    const hideTimer = useRef<number | null>(null);
    const pinnedRef = useRef(false);
    const frame = useRef<number | null>(null);

    const reducedMotion = usePrefersReducedMotion();
    const compact = useIsCompact();
    const { language } = useLanguage();
    const content = getContent(language);
    const { hero, brainRegions, brainUI } = content;

    const regionData = brainRegions as BrainRegionData;

    const labels = useMemo(
        () =>
            Object.fromEntries(
                BRAIN_REGIONS.map((region) => {
                    const title = regionData[region]?.title ?? region;
                    return [
                        region,
                        title
                            .replace(/\blobe\b/gi, "")
                            .replace(/\s+/g, " ")
                            .trim(),
                    ];
                })
            ) as Record<BrainRegion, string>,
        [regionData]
    );

    const clearHideTimer = useCallback(() => {
        if (hideTimer.current !== null) {
            window.clearTimeout(hideTimer.current);
            hideTimer.current = null;
        }
    }, []);

    const hideTooltip = useCallback(() => {
        pinnedRef.current = false;
        setActiveRegion(null);
        setTooltip((prev) => ({ ...prev, visible: false }));
    }, []);

    const showRegion = useCallback((region: BrainRegion, x: number, y: number) => {
        clearHideTimer();
        setActiveRegion(region);
        setTooltip({ x, y, region, visible: true });
    }, [clearHideTimer]);

    const handleRegionEnter = useCallback(
        (region: BrainRegion, event: React.PointerEvent<SVGElement>) => {
            if (event.pointerType === "touch") return;
            showRegion(region, event.clientX, event.clientY);
        },
        [showRegion]
    );

    const handleRegionLeave = useCallback(
        (event: React.PointerEvent<SVGElement>) => {
            if (event.pointerType === "touch" || pinnedRef.current) return;
            clearHideTimer();
            hideTimer.current = window.setTimeout(hideTooltip, 90);
        },
        [clearHideTimer, hideTooltip]
    );

    const handleRegionActivate = useCallback(
        (region: BrainRegion) => {
            pinnedRef.current = true;
            const box = tiltRef.current?.getBoundingClientRect();
            showRegion(
                region,
                box ? box.left + box.width / 2 : window.innerWidth / 2,
                box ? box.top + box.height * 0.42 : window.innerHeight / 2
            );
        },
        [showRegion]
    );

    // Dismiss a pinned tooltip when tapping anywhere outside the brain.
    useEffect(() => {
        const onPointerDown = (event: PointerEvent) => {
            if (!pinnedRef.current) return;
            const target = event.target as Node | null;
            if (target && sectionRef.current?.contains(target)) return;
            hideTooltip();
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [hideTooltip]);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") hideTooltip();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [hideTooltip]);

    useEffect(() => () => clearHideTimer(), [clearHideTimer]);

    // Gentle pointer parallax — disabled for reduced motion and touch.
    const handlePointerMove = useCallback(
        (event: React.PointerEvent) => {
            if (reducedMotion || event.pointerType !== "mouse" || !tiltRef.current) return;

            const { clientX, clientY } = event;
            if (frame.current !== null) return;

            frame.current = window.requestAnimationFrame(() => {
                frame.current = null;
                if (!tiltRef.current) return;
                const rotateY = (clientX / window.innerWidth - 0.5) * 12;
                const rotateX = -(clientY / window.innerHeight - 0.5) * 10;
                tiltRef.current.style.transform = `perspective(1200px) rotateY(${rotateY.toFixed(
                    2
                )}deg) rotateX(${rotateX.toFixed(2)}deg)`;
            });
        },
        [reducedMotion]
    );

    const handlePointerLeave = useCallback(() => {
        if (!tiltRef.current) return;
        tiltRef.current.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
    }, []);

    const scrollToContent = () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const activeData = tooltip.region ? regionData[tooltip.region] ?? null : null;

    return (
        <>
            <TooltipPortal tooltip={tooltip} data={activeData} />

            <div
                ref={sectionRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onPointerDown={() => {
                    if (pinnedRef.current) hideTooltip();
                }}
                className="relative flex h-[100svh] min-h-[620px] w-full items-center justify-center overflow-hidden bg-background"
            >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.10),transparent_62%)]" />
                <div className="pointer-events-none absolute inset-0 bg-grid-white/5 opacity-40" />

                <div
                    ref={tiltRef}
                    className="relative z-10 w-full max-w-4xl px-2 pb-10 pt-32 transition-transform duration-200 ease-out sm:px-6 sm:pb-20 sm:pt-24"
                    style={{ transform: "perspective(1200px)" }}
                >
                    <div
                        className={`mx-auto w-full max-h-[68svh] ${
                            compact ? "aspect-[566/466]" : "aspect-[776/596]"
                        }`}
                    >
                        <BrainSVG
                            activeRegion={activeRegion}
                            labels={labels}
                            compact={compact}
                            onRegionEnter={handleRegionEnter}
                            onRegionLeave={handleRegionLeave}
                            onRegionActivate={handleRegionActivate}
                        />
                    </div>

                    <div className="mt-4 flex flex-wrap justify-center gap-2 px-2 xl:hidden">
                        {BRAIN_REGIONS.map((region) => (
                            <button
                                key={region}
                                onPointerDown={(event) => event.stopPropagation()}
                                onClick={() => handleRegionActivate(region)}
                                className={`rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                                    activeRegion === region
                                        ? "border-primary/60 bg-primary/15 text-primary"
                                        : "border-border/70 bg-card/50 text-muted-foreground"
                                }`}
                            >
                                {labels[region]}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 top-20 z-20 px-4 text-center sm:top-24">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-primary/70">
                        {brainUI.heading}
                    </p>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                        {hero.name}
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
                        {brainUI.instruction}
                    </p>
                </div>

                <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center px-4">
                    <button
                        onClick={scrollToContent}
                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-border/70 bg-card/60 px-7 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-primary/50 hover:bg-card/90"
                    >
                        <span className="relative">{brainUI.cta}</span>
                        <svg
                            className="h-4 w-4 text-primary transition-transform group-hover:translate-y-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </button>
                </div>

                <div className="sr-only" aria-live="polite">
                    {activeData ? `${activeData.title}: ${activeData.skill}. ${activeData.desc}` : ""}
                </div>
            </div>
        </>
    );
}
