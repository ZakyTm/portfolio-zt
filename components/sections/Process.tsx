"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Check, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 7200;

export default function Process() {
    const { language } = useLanguage();
    const content = getContent(language);
    const { process: copy } = content;
    const stages = copy.stages;

    const [index, setIndex] = useState(0);
    const [auto, setAuto] = useState(true);
    const [paused, setPaused] = useState(false);
    const [reduceMotion, setReduceMotion] = useState(false);
    const stage = stages[index];

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => {
            setReduceMotion(query.matches);
            if (query.matches) setAuto(false);
        };
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        if (!auto || paused) return;
        const timer = window.setTimeout(
            () => setIndex((prev) => (prev + 1) % stages.length),
            AUTO_MS
        );
        return () => window.clearTimeout(timer);
    }, [auto, paused, index, stages.length]);

    return (
        <section
            id="process"
            className="relative overflow-hidden border-t border-border/40 py-24"
        >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[140px]" />

            <div className="container relative z-10 mx-auto px-4">
                <div className="mb-14 max-w-2xl">
                    <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-primary">
                        {copy.eyebrow}
                    </p>
                    <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">{copy.title}</h2>
                    <p className="text-lg text-muted-foreground">{copy.subtitle}</p>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground/80">
                        {copy.intro}
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:gap-10">
                    {/* stage rail */}
                    <div
                        className="relative grid grid-cols-2 gap-2 pb-2 lg:flex lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                        onFocus={() => setPaused(true)}
                        onBlur={() => setPaused(false)}
                    >
                        {stages.map((item, i) => {
                            const isActive = i === index;
                            const isDone = i < index;
                            return (
                                <div key={item.id} className="relative flex min-w-0 items-center">
                                    {i < stages.length - 1 && (
                                        <span
                                            aria-hidden
                                            className={cn(
                                                "absolute left-4 top-9 hidden h-[calc(100%-1rem)] w-px lg:block",
                                                isDone ? "bg-primary/50" : "bg-border/70"
                                            )}
                                        />
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIndex(i);
                                            setPaused(true);
                                        }}
                                        aria-current={isActive ? "step" : undefined}
                                        className={cn(
                                            "group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all duration-300",
                                            isActive
                                                ? "border-primary/40 bg-primary/10"
                                                : "border-transparent hover:border-border/70 hover:bg-card/60"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] transition-colors",
                                                isActive
                                                    ? "border-primary/60 bg-primary/20 text-primary"
                                                    : isDone
                                                        ? "border-primary/30 bg-primary/5 text-primary/70"
                                                        : "border-border/70 bg-card/50 text-muted-foreground"
                                            )}
                                        >
                                            {isDone ? <Check size={13} /> : String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span>
                                            <span
                                                className={cn(
                                                    "block text-sm font-semibold transition-colors",
                                                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                                                )}
                                            >
                                                {item.label}
                                            </span>
                                            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/60">
                                                {copy.stageLabel} {String(i + 1).padStart(2, "0")}
                                            </span>
                                        </span>
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* detail panel */}
                    <div
                        className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm"
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                    >
                        <div className="flex items-center justify-between border-b border-border/60 px-6 py-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
                                {copy.stageLabel} {String(index + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
                            </span>
                            <button
                                type="button"
                                onClick={() => setAuto((prev) => !prev)}
                                disabled={reduceMotion}
                                aria-pressed={auto}
                                className={cn(
                                    "flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors",
                                    auto
                                        ? "border-primary/40 bg-primary/10 text-primary"
                                        : "border-border/60 text-muted-foreground hover:text-foreground",
                                    reduceMotion && "cursor-not-allowed opacity-50"
                                )}
                                title={auto ? copy.autoOn : copy.autoOff}
                            >
                                {auto ? <Pause size={11} /> : <Play size={11} />}
                                {auto ? copy.autoOn : copy.autoOff}
                            </button>
                        </div>

                        <div className="relative min-h-[300px] px-6 py-8 sm:px-9 sm:py-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={stage.id}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.42, ease: EASE }}
                                >
                                    <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                        {stage.tagline}
                                    </p>
                                    <h3 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
                                        {stage.label}
                                    </h3>
                                    <p className="mb-8 max-w-xl leading-relaxed text-muted-foreground">
                                        {stage.description}
                                    </p>

                                    <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                                        <ArrowDown size={12} /> {copy.deliverables}
                                    </p>
                                    <ul className="space-y-2.5">
                                        {stage.deliverables.map((item) => (
                                            <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                                                    <Check size={10} />
                                                </span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="h-0.5 w-full bg-border/50">
                            {auto && !paused && !reduceMotion && (
                                <motion.div
                                    key={`bar-${index}-${auto}`}
                                    className="h-full origin-left bg-primary/70"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
