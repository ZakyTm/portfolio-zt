"use client";

import { useEffect, useRef } from "react";

/**
 * ThreeBackground — A subtle, animated particle network rendered via Three.js.
 * Drop this into layout.tsx as a fixed, full-viewport background layer.
 * Adapts to the current theme by reading CSS custom properties.
 */
export default function ThreeBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let animId: number;
        let disposed = false;

        // Respect reduced-motion: leave the canvas empty instead of animating.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        async function init() {
            const THREE = await import("three");
            if (disposed || !canvasRef.current) return;

            const canvas = canvasRef.current;
            const renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
            });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(
                50,
                window.innerWidth / window.innerHeight,
                0.1,
                1000
            );
            camera.position.z = 5;

            // ── Particles ──
            const COUNT = 100;
            const positions = new Float32Array(COUNT * 3);
            const velocities: { x: number; y: number; z: number }[] = [];

            for (let i = 0; i < COUNT; i++) {
                positions[i * 3] = (Math.random() - 0.5) * 14;
                positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
                velocities.push({
                    x: (Math.random() - 0.5) * 0.002,
                    y: (Math.random() - 0.5) * 0.002,
                    z: (Math.random() - 0.5) * 0.001,
                });
            }

            const pointGeo = new THREE.BufferGeometry();
            pointGeo.setAttribute(
                "position",
                new THREE.BufferAttribute(positions, 3)
            );

            const pointMat = new THREE.PointsMaterial({
                color: 0x38bdf8,
                size: 0.035,
                transparent: true,
                opacity: 0.7,
                sizeAttenuation: true,
            });

            const points = new THREE.Points(pointGeo, pointMat);
            scene.add(points);

            // ── Connection lines ──
            const MAX_LINES = COUNT * 30 * 6;
            const lineGeo = new THREE.BufferGeometry();
            const linePositions = new Float32Array(MAX_LINES);
            lineGeo.setAttribute(
                "position",
                new THREE.BufferAttribute(linePositions, 3)
            );

            const lineMat = new THREE.LineBasicMaterial({
                color: 0x38bdf8,
                transparent: true,
                opacity: 0.12,
            });

            const lines = new THREE.LineSegments(lineGeo, lineMat);
            scene.add(lines);

            // ── Read the signature color from CSS tokens for dark/light adaptation ──
            // Our tokens are HSL triplets ("198 93% 60%"), not hex.
            const FALLBACK = new THREE.Color(0x38bdf8);
            function parseCssColor(value: string): import("three").Color {
                const raw = value.trim();
                if (!raw) return FALLBACK.clone();
                if (raw.startsWith("#")) return new THREE.Color(raw);

                const parts = raw
                    .replace(/%/g, "")
                    .split(/[\s,/]+/)
                    .filter(Boolean)
                    .map(Number);

                if (
                    parts.length >= 3 &&
                    parts.every((n) => Number.isFinite(n))
                ) {
                    return new THREE.Color().setHSL(
                        ((parts[0] % 360) + 360) % 360 / 360,
                        Math.min(Math.max(parts[1], 0), 100) / 100,
                        Math.min(Math.max(parts[2], 0), 100) / 100
                    );
                }
                return FALLBACK.clone();
            }

            function updateColors() {
                const style = getComputedStyle(document.documentElement);
                const color = parseCssColor(
                    style.getPropertyValue("--primary")
                );
                const isDark = document.documentElement.classList.contains("dark");

                pointMat.color.copy(color);
                lineMat.color.copy(color);
                lineMat.opacity = isDark ? 0.16 : 0.1;
                pointMat.opacity = isDark ? 0.85 : 0.6;
            }
            updateColors();

            // next-themes toggles the `dark` class on <html>.
            const observer = new MutationObserver(updateColors);
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ["class"],
            });

            // ── Animation loop ──
            const MAX_DIST = 2.0;
            let paused = false;

            function animate() {
                if (paused) return;
                animId = requestAnimationFrame(animate);
                const pos = pointGeo.attributes.position.array as Float32Array;

                for (let i = 0; i < COUNT; i++) {
                    pos[i * 3] += velocities[i].x;
                    pos[i * 3 + 1] += velocities[i].y;
                    pos[i * 3 + 2] += velocities[i].z;

                    if (Math.abs(pos[i * 3]) > 7) velocities[i].x *= -1;
                    if (Math.abs(pos[i * 3 + 1]) > 7) velocities[i].y *= -1;
                    if (Math.abs(pos[i * 3 + 2]) > 3) velocities[i].z *= -1;
                }

                pointGeo.attributes.position.needsUpdate = true;

                // Rebuild lines each frame
                let idx = 0;
                for (let i = 0; i < COUNT && idx < MAX_LINES - 6; i++) {
                    for (let j = i + 1; j < COUNT && idx < MAX_LINES - 6; j++) {
                        const dx = pos[i * 3] - pos[j * 3];
                        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
                        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
                        if (dx * dx + dy * dy + dz * dz < MAX_DIST * MAX_DIST) {
                            linePositions[idx++] = pos[i * 3];
                            linePositions[idx++] = pos[i * 3 + 1];
                            linePositions[idx++] = pos[i * 3 + 2];
                            linePositions[idx++] = pos[j * 3];
                            linePositions[idx++] = pos[j * 3 + 1];
                            linePositions[idx++] = pos[j * 3 + 2];
                        }
                    }
                }
                for (let i = idx; i < linePositions.length; i++)
                    linePositions[i] = 0;

                lineGeo.attributes.position.needsUpdate = true;

                points.rotation.y += 0.0003;
                lines.rotation.y += 0.0003;

                renderer.render(scene, camera);
            }

            animate();

            // ── Pause when the tab is hidden to save battery / CPU ──
            const onVisibility = () => {
                if (document.hidden) {
                    paused = true;
                    cancelAnimationFrame(animId);
                } else if (paused) {
                    paused = false;
                    animate();
                }
            };
            document.addEventListener("visibilitychange", onVisibility);

            // ── Resize ──
            const onResize = () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            };
            window.addEventListener("resize", onResize);

            // Cleanup
            return () => {
                observer.disconnect();
                document.removeEventListener("visibilitychange", onVisibility);
                window.removeEventListener("resize", onResize);
                paused = true;
                cancelAnimationFrame(animId);
                renderer.dispose();
                pointGeo.dispose();
                pointMat.dispose();
                lineGeo.dispose();
                lineMat.dispose();
            };
        }

        let cleanup: (() => void) | undefined;
        let unmounted = false;
        init().then((fn) => {
            if (unmounted) {
                fn?.();
            } else {
                cleanup = fn;
            }
        });

        return () => {
            unmounted = true;
            disposed = true;
            cancelAnimationFrame(animId);
            cleanup?.();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none fixed inset-0 z-0"
            style={{ opacity: 0.45 }}
            aria-hidden="true"
        />
    );
}
