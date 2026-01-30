"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { siteContent } from "@/lib/content";

const FRAME_COUNT = 224;
const ANIMATION_DURATION = 4000; // 4 seconds for full animation
const AUTO_PLAY_DELAY = 500; // Delay before auto-play starts

export default function ScrollHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadProgress, setLoadProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(false);
    const [animationComplete, setAnimationComplete] = useState(false);

    // Check for mobile
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Preload all frames
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/hero-frames/frame-${String(i).padStart(3, "0")}.jpg`;
            img.onload = () => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                    setIsLoaded(true);
                }
            };
            loadedImages[i - 1] = img;
        }
    }, []);

    // Draw frame to canvas
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[frameIndex]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[frameIndex];

        // Calculate scaling to cover viewport
        const scale = Math.max(
            canvas.width / img.width,
            canvas.height / img.height
        );
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }, [images]);

    // Auto-play animation
    useEffect(() => {
        if (!isLoaded || isMobile || isAutoPlaying) return;

        // Start auto-play after delay
        const startTimeout = setTimeout(() => {
            setIsAutoPlaying(true);

            const startTime = performance.now();

            const animate = (currentTime: number) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / ANIMATION_DURATION, 1);

                // Easing function for smooth animation
                const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
                const easedProgress = easeOutCubic(progress);

                const frameIndex = Math.floor(easedProgress * (FRAME_COUNT - 1));
                setCurrentFrame(frameIndex);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setAnimationComplete(true);
                    // Auto scroll to content after animation
                    setTimeout(() => {
                        scrollToContent();
                    }, 800);
                }
            };

            requestAnimationFrame(animate);
        }, AUTO_PLAY_DELAY);

        return () => clearTimeout(startTimeout);
    }, [isLoaded, isMobile, isAutoPlaying]);

    // Canvas setup and frame rendering
    useEffect(() => {
        if (!isLoaded || !canvasRef.current || isMobile) return;

        const canvas = canvasRef.current;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame(currentFrame);
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        // Draw current frame
        drawFrame(currentFrame);

        return () => {
            window.removeEventListener("resize", resizeCanvas);
        };
    }, [isLoaded, currentFrame, isMobile, drawFrame]);

    // Scroll to main content
    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        });
    };

    // Skip animation
    const skipAnimation = () => {
        setCurrentFrame(FRAME_COUNT - 1);
        setAnimationComplete(true);
        setTimeout(() => {
            scrollToContent();
        }, 300);
    };

    const { hero } = siteContent;

    return (
        <div
            ref={containerRef}
            className="relative h-screen w-full overflow-hidden"
        >
            {/* Loading State */}
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
                    <div className="text-2xl font-bold text-primary mb-4">
                        Loading Experience
                    </div>
                    <div className="w-64 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${loadProgress}%` }}
                        />
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                        {loadProgress}%
                    </div>
                </div>
            )}

            {/* Canvas for animation */}
            {!isMobile && (
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                />
            )}

            {/* Mobile fallback - auto-advance to last frame */}
            {isMobile && isLoaded && (
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(/hero-frames/frame-224.jpg)`,
                    }}
                />
            )}

            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80" />

            {/* Text Content - fades in as animation progresses */}
            <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4 transition-opacity duration-500"
                style={{ opacity: Math.min(currentFrame / (FRAME_COUNT * 0.3), 1) }}
            >
                {/* Glowing Name */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-white drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                    <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-violet-500 bg-clip-text text-transparent">
                        {hero.name.split(" ")[0]}
                    </span>{" "}
                    <span className="text-white/90">{hero.name.split(" ")[1]}</span>
                </h1>

                {/* Subtitle */}
                <p className="text-xl md:text-2xl text-white/80 font-light mb-2 tracking-wide">
                    AI Developer & Full-Stack Engineer
                </p>

                {/* Tagline */}
                <p className="text-lg text-violet-300/80 mb-8">
                    Bridging Intelligence and Innovation
                </p>

                {/* CTA Button - appears after animation */}
                {animationComplete && (
                    <button
                        onClick={scrollToContent}
                        className="group relative px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 animate-fade-in"
                    >
                        {/* Glassmorphism background */}
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-full" />

                        {/* Gradient border glow */}
                        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-violet-500/20" />

                        <span className="relative z-10 text-white font-medium flex items-center gap-2">
                            Explore Portfolio
                            <svg
                                className="w-5 h-5 transform group-hover:translate-y-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                                />
                            </svg>
                        </span>
                    </button>
                )}
            </div>

            {/* Skip button - bottom right */}
            {!animationComplete && isLoaded && (
                <button
                    onClick={skipAnimation}
                    className="absolute bottom-8 right-8 z-20 text-white/50 hover:text-white/80 text-sm transition-colors"
                >
                    Skip →
                </button>
            )}

            {/* Progress bar - bottom */}
            {isAutoPlaying && !animationComplete && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
                    <div
                        className="h-full bg-violet-500 transition-all duration-100"
                        style={{ width: `${(currentFrame / (FRAME_COUNT - 1)) * 100}%` }}
                    />
                </div>
            )}
        </div>
    );
}
