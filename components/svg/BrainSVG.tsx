"use client";

import { useId } from "react";

export type BrainRegion =
    | "frontal"
    | "parietal"
    | "temporal"
    | "occipital"
    | "cerebellum"
    | "stem";

export const BRAIN_REGIONS: BrainRegion[] = [
    "frontal",
    "parietal",
    "temporal",
    "occipital",
    "cerebellum",
    "stem",
];

const CYAN = "hsl(var(--primary))";
const SURFACE = "hsl(var(--card))";

/* ---------------------------------------------------------------
   Geometry — lateral view, anterior on the left.
   Lobe tiles are drawn so the cerebrum occludes the cerebellum and
   brainstem exactly like a real hemisphere would from this angle.
   --------------------------------------------------------------- */

const FRONTAL = `M 342 34 C 334 56, 316 74, 322 98 C 326 116, 302 128, 304 150 C 306 170, 282 184, 274 206 C 256 216, 226 232, 194 248 C 164 268, 152 280, 144 294 C 122 302, 96 298, 78 284 C 56 276, 40 258, 36 236 C 24 216, 22 190, 32 168 C 28 144, 38 118, 56 102 C 64 80, 84 62, 108 54 C 124 38, 152 28, 178 30 C 202 20, 232 18, 256 24 C 282 18, 314 22, 342 34 Z`;

const PARIETAL = `M 342 34 C 368 28, 396 34, 416 48 C 442 52, 468 66, 484 86 C 508 96, 526 118, 536 152 C 514 172, 496 194, 478 214 C 434 206, 388 200, 344 196 C 308 198, 290 202, 274 206 C 282 184, 306 170, 304 150 C 302 128, 326 116, 322 98 C 316 74, 334 56, 342 34 Z`;

const TEMPORAL = `M 144 294 C 152 280, 164 268, 194 248 C 226 232, 256 216, 274 206 C 290 202, 308 198, 344 196 C 388 200, 434 206, 478 214 C 468 242, 472 272, 456 304 C 448 306, 436 310, 418 316 C 372 332, 326 350, 294 364 L 254 378 C 226 386, 194 388, 168 378 C 142 374, 120 358, 114 336 C 108 316, 122 298, 144 294 Z`;

const OCCIPITAL = `M 536 152 C 554 168, 564 192, 558 214 C 564 236, 554 260, 536 274 C 526 286, 516 290, 506 292 C 494 295, 476 299, 456 304 C 472 272, 468 242, 478 214 C 496 194, 514 172, 536 152 Z`;

const CEREBELLUM = `M 294 364 C 326 350, 372 332, 418 316 C 436 310, 448 306, 456 304 C 476 299, 494 295, 506 292 C 526 318, 512 358, 466 386 C 404 398, 342 390, 302 374 L 294 364 Z`;

const STEM = `M 254 378 L 294 364 L 302 374 C 313 396, 326 418, 340 442 C 332 448, 322 452, 312 452 C 297 436, 285 424, 276 414 C 272 411, 265 408, 260 403 C 251 395, 249 385, 254 378 Z`;

const SULCI: Record<BrainRegion, string[]> = {
    frontal: [
        "M 298 24 C 292 46, 276 62, 282 84 C 286 102, 266 116, 270 138 C 274 156, 254 170, 252 194",
        "M 256 24 C 248 44, 232 56, 212 54 C 194 52, 182 64, 166 64",
        "M 178 30 C 174 48, 158 60, 140 58",
        "M 280 76 C 254 80, 230 92, 204 88 C 180 84, 158 98, 134 92 C 114 86, 100 72, 108 54",
        "M 216 90 C 210 110, 194 120, 174 118",
        "M 268 124 C 240 128, 214 142, 186 138 C 160 134, 136 148, 110 142 C 86 136, 70 120, 56 102",
        "M 148 142 C 142 162, 124 172, 104 168",
        "M 258 164 C 230 168, 204 182, 176 178 C 148 174, 124 188, 96 184 C 72 180, 52 174, 32 168",
        "M 188 180 C 182 198, 164 208, 144 204",
        "M 224 202 C 198 208, 174 222, 148 220 C 122 218, 98 232, 72 228 C 54 226, 44 230, 36 236",
        "M 126 222 C 120 242, 104 252, 84 250 C 66 248, 56 258, 50 268",
        "M 164 244 C 146 256, 126 268, 104 272 C 92 274, 84 278, 78 284",
    ],
    parietal: [
        "M 378 34 C 370 56, 354 74, 360 96 C 364 114, 344 130, 348 152 C 350 168, 336 182, 334 196",
        "M 416 48 C 408 68, 392 80, 372 78",
        "M 360 106 C 388 104, 416 94, 444 102 C 464 108, 476 98, 484 86",
        "M 436 102 C 432 124, 416 138, 396 136 C 378 134, 364 146, 356 162",
        "M 482 114 C 476 136, 460 152, 438 156 C 418 160, 402 174, 392 188",
        "M 506 144 C 490 158, 472 172, 454 184",
    ],
    temporal: [
        "M 142 314 C 174 300, 206 280, 240 270 C 274 260, 308 246, 344 240 C 378 234, 412 230, 446 234",
        "M 228 272 C 222 290, 206 300, 188 300",
        "M 326 244 C 320 262, 304 272, 286 272",
        "M 408 234 C 402 252, 386 262, 368 262",
        "M 114 336 C 132 338, 148 346, 164 344 C 196 334, 228 320, 264 312 C 300 304, 334 290, 370 284 C 398 278, 424 276, 450 278",
        "M 256 314 C 250 332, 234 342, 214 342",
        "M 352 288 C 346 306, 328 316, 308 316",
        "M 168 378 C 182 366, 202 360, 224 356 C 252 350, 280 340, 308 332",
    ],
    occipital: [
        "M 496 200 C 516 198, 534 190, 548 184",
        "M 558 214 C 542 216, 526 212, 514 222 C 504 230, 492 234, 480 234",
        "M 526 216 C 522 234, 508 244, 490 246",
        "M 536 274 C 522 266, 506 264, 490 268 C 480 270, 472 274, 466 278",
        "M 514 252 C 508 268, 494 278, 478 280",
    ],
    cerebellum: [
        "M 358 334 C 408 323, 462 310, 510 296",
        "M 332 344 C 392 332, 456 318, 516 302",
        "M 312 356 C 380 344, 452 330, 522 314",
        "M 298 367 C 372 356, 448 342, 524 326",
        "M 306 376 C 378 368, 448 354, 520 338",
        "M 322 384 C 388 378, 446 366, 510 350",
        "M 346 391 C 398 386, 446 376, 494 364",
        "M 378 395 C 416 391, 446 384, 476 376",
        "M 412 394 C 436 391, 456 386, 474 381",
    ],
    stem: [
        "M 260 390 C 274 387, 288 381, 299 372",
        "M 266 401 C 280 398, 293 391, 305 382",
        "M 276 414 C 289 410, 301 403, 312 393",
        "M 294 416 C 304 427, 314 438, 324 448",
    ],
};

const CEREBRUM_OUTLINE = `M 342 34 C 368 28, 396 34, 416 48 C 442 52, 468 66, 484 86 C 508 96, 526 118, 536 152 C 554 168, 564 192, 558 214 C 564 236, 554 260, 536 274 C 526 286, 516 290, 506 292 C 494 295, 476 299, 456 304 C 448 306, 436 310, 418 316 C 372 332, 326 350, 294 364 L 254 378 C 226 386, 194 388, 168 378 C 142 374, 120 358, 114 336 C 108 316, 122 298, 144 294 C 152 280, 164 268, 194 248 C 226 232, 256 216, 274 206 C 282 184, 306 170, 304 150 C 302 128, 326 116, 322 98 C 316 74, 334 56, 342 34 Z`;

const LOBES: { region: BrainRegion; d: string }[] = [
    { region: "frontal", d: FRONTAL },
    { region: "parietal", d: PARIETAL },
    { region: "temporal", d: TEMPORAL },
    { region: "occipital", d: OCCIPITAL },
];

/* Neural mesh — small enough to read as "instrumented", not decorative noise. */
type Node = readonly [number, number, number];

const NODES: Node[] = [
    [120, 120, 1.9], [168, 196, 2.2], [104, 258, 1.9], [206, 120, 1.9],
    [246, 196, 2.1], [196, 300, 1.9], [300, 96, 2.1], [356, 128, 2.0],
    [416, 164, 1.9], [456, 206, 1.9], [330, 196, 2.4], [268, 300, 1.9],
    [330, 330, 1.9], [382, 300, 1.9], [430, 262, 1.9], [500, 196, 2.1],
    [512, 256, 1.9], [150, 352, 1.8], [232, 362, 1.8],
];

const LINKS = [
    "M 120 120 C 138 150, 152 172, 168 196",
    "M 120 120 C 146 116, 176 116, 206 120",
    "M 120 120 C 112 162, 108 210, 104 258",
    "M 206 120 C 228 150, 236 172, 246 196",
    "M 168 196 C 186 224, 196 258, 196 300",
    "M 246 196 C 268 168, 288 140, 300 96",
    "M 246 196 C 276 200, 302 198, 330 196",
    "M 300 96 C 324 108, 342 118, 356 128",
    "M 356 128 C 386 142, 404 154, 416 164",
    "M 416 164 C 436 180, 448 194, 456 206",
    "M 456 206 C 476 200, 490 198, 500 196",
    "M 500 196 C 508 220, 512 240, 512 256",
    "M 512 256 C 490 262, 458 262, 430 262",
    "M 430 262 C 414 278, 396 290, 382 300",
    "M 382 300 C 362 318, 344 326, 330 330",
    "M 330 330 C 310 320, 288 310, 268 300",
    "M 268 300 C 244 300, 216 300, 196 300",
    "M 196 300 C 176 320, 162 336, 150 352",
    "M 150 352 C 176 360, 204 364, 232 362",
    "M 232 362 C 252 348, 260 318, 268 300",
    "M 330 196 C 366 208, 400 232, 430 262",
    "M 104 258 C 122 288, 134 322, 150 352",
    "M 206 120 C 246 108, 274 100, 300 96",
];

const PULSE_LINKS = [0, 4, 9, 12, 16, 20];

const CEREBELLUM_NODES: Node[] = [[380, 344, 1.8], [444, 336, 1.8]];
const STEM_NODES: Node[] = [[288, 404, 1.8], [296, 424, 1.6]];

const REGION_FOCUS: Record<BrainRegion, { cx: number; cy: number; rx: number; ry: number }> = {
    frontal: { cx: 170, cy: 165, rx: 145, ry: 145 },
    parietal: { cx: 405, cy: 130, rx: 130, ry: 100 },
    temporal: { cx: 290, cy: 300, rx: 160, ry: 78 },
    occipital: { cx: 512, cy: 222, rx: 58, ry: 78 },
    cerebellum: { cx: 400, cy: 345, rx: 110, ry: 52 },
    stem: { cx: 292, cy: 410, rx: 34, ry: 50 },
};

const LABELS: Record<
    BrainRegion,
    { x: number; y: number; anchor: "start" | "middle" | "end"; leader: string; dot: [number, number] }
> = {
    frontal: {
        x: -18,
        y: 212,
        anchor: "end",
        leader: "M -14 204 L 34 208 L 66 214",
        dot: [66, 214],
    },
    temporal: {
        x: -10,
        y: 388,
        anchor: "end",
        leader: "M -6 380 L 44 382 L 92 370 L 126 348",
        dot: [126, 348],
    },
    parietal: {
        x: 596,
        y: 104,
        anchor: "start",
        leader: "M 592 96 L 544 92 L 502 96",
        dot: [502, 96],
    },
    occipital: {
        x: 592,
        y: 216,
        anchor: "start",
        leader: "M 588 208 L 566 212 L 546 214",
        dot: [546, 214],
    },
    cerebellum: {
        x: 598,
        y: 338,
        anchor: "start",
        leader: "M 594 330 L 558 332 L 524 334",
        dot: [524, 334],
    },
    stem: {
        x: 292,
        y: 484,
        anchor: "middle",
        leader: "M 292 472 L 292 450 L 292 434",
        dot: [292, 434],
    },
};

interface BrainSVGProps {
    activeRegion: BrainRegion | null;
    labels: Record<BrainRegion, string>;
    compact?: boolean;
    onRegionEnter: (region: BrainRegion, event: React.PointerEvent<SVGElement>) => void;
    onRegionLeave: (event: React.PointerEvent<SVGElement>) => void;
    onRegionActivate: (region: BrainRegion) => void;
}

export default function BrainSVG({
    activeRegion,
    labels,
    compact = false,
    onRegionEnter,
    onRegionLeave,
    onRegionActivate,
}: BrainSVGProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const id = (name: string) => `${uid}-${name}`;
    const viewBox = compact ? "8 6 566 466" : "-56 -44 776 596";

    const bind = (region: BrainRegion) => ({
        role: "button" as const,
        tabIndex: 0,
        cursor: "pointer",
        "aria-label": labels[region],
        onPointerEnter: (e: React.PointerEvent<SVGElement>) => onRegionEnter(region, e),
        onPointerLeave: onRegionLeave,
        onPointerDown: (e: React.PointerEvent<SVGElement>) => {
            e.stopPropagation();
            onRegionActivate(region);
        },
        onFocus: () => onRegionActivate(region),
        onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onRegionActivate(region);
            }
        },
    });

    const renderLobe = (region: BrainRegion, d: string) => {
        const active = activeRegion === region;
        return (
            <g key={region} className="transition-opacity duration-300" {...bind(region)}>
                <path d={d} style={{ fill: SURFACE }} />
                <path d={d} style={{ fill: `url(#${id("body")})` }} />
                <g clipPath={`url(#${id(region)}Clip)`} pointerEvents="none">
                    <ellipse
                        cx={REGION_FOCUS[region].cx}
                        cy={REGION_FOCUS[region].cy}
                        rx={REGION_FOCUS[region].rx}
                        ry={REGION_FOCUS[region].ry}
                        className="transition-opacity duration-500"
                        style={{
                            fill: `url(#${id("focus")})`,
                            opacity: active ? 1 : 0,
                        }}
                    />
                    <g
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-opacity duration-300"
                        style={{ stroke: CYAN, strokeOpacity: active ? 0.62 : 0.36 }}
                        strokeWidth={active ? 1.35 : 1.1}
                    >
                        {SULCI[region].map((s, i) => (
                            <path key={`s-${region}-${i}`} d={s} />
                        ))}
                    </g>
                </g>
                <path
                    d={d}
                    fill="none"
                    className="transition-all duration-300"
                    style={{ stroke: CYAN, strokeOpacity: active ? 0.6 : 0.22 }}
                    strokeWidth={active ? 2 : 1.4}
                    strokeLinejoin="round"
                />
            </g>
        );
    };

    const renderSubRegion = (region: BrainRegion, d: string) => {
        const active = activeRegion === region;
        return (
            <g key={region} className="transition-opacity duration-300" {...bind(region)}>
                <path d={d} style={{ fill: SURFACE }} />
                <path d={d} style={{ fill: `url(#${id("stemBody")})` }} />
                <g clipPath={`url(#${id(region)}Clip)`} pointerEvents="none">
                    <ellipse
                        cx={REGION_FOCUS[region].cx}
                        cy={REGION_FOCUS[region].cy}
                        rx={REGION_FOCUS[region].rx}
                        ry={REGION_FOCUS[region].ry}
                        className="transition-opacity duration-500"
                        style={{ fill: `url(#${id("focus")})`, opacity: active ? 1 : 0 }}
                    />
                    <g
                        fill="none"
                        strokeLinecap="round"
                        className="transition-opacity duration-300"
                        style={{ stroke: CYAN, strokeOpacity: active ? 0.6 : 0.34 }}
                        strokeWidth={active ? 1.3 : 1}
                    >
                        {SULCI[region].map((s, i) => (
                            <path key={`s-${region}-${i}`} d={s} />
                        ))}
                    </g>
                </g>
                <path
                    d={d}
                    fill="none"
                    className="transition-all duration-300"
                    style={{ stroke: CYAN, strokeOpacity: active ? 0.95 : 0.66 }}
                    strokeWidth={active ? 2.2 : 1.6}
                    strokeLinejoin="round"
                />
            </g>
        );
    };

    return (
        <svg
            viewBox={viewBox}
            className="h-full w-full select-none"
            preserveAspectRatio="xMidYMid meet"
            role="group"
            aria-label="Interactive brain map of skills"
        >
            <defs>
                <radialGradient id={id("halo")} cx="0.45" cy="0.46" r="0.62">
                    <stop offset="0" style={{ stopColor: CYAN, stopOpacity: 0.14 }} />
                    <stop offset="0.55" style={{ stopColor: CYAN, stopOpacity: 0.05 }} />
                    <stop offset="1" style={{ stopColor: CYAN, stopOpacity: 0 }} />
                </radialGradient>

                <linearGradient id={id("body")} x1="0.05" y1="0" x2="0.9" y2="1">
                    <stop offset="0" style={{ stopColor: CYAN, stopOpacity: 0.16 }} />
                    <stop offset="0.55" style={{ stopColor: CYAN, stopOpacity: 0.06 }} />
                    <stop offset="1" style={{ stopColor: CYAN, stopOpacity: 0.02 }} />
                </linearGradient>

                <linearGradient id={id("stemBody")} x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0" style={{ stopColor: CYAN, stopOpacity: 0.2 }} />
                    <stop offset="1" style={{ stopColor: CYAN, stopOpacity: 0.05 }} />
                </linearGradient>

                <radialGradient id={id("focus")} cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" style={{ stopColor: CYAN, stopOpacity: 0.4 }} />
                    <stop offset="0.6" style={{ stopColor: CYAN, stopOpacity: 0.16 }} />
                    <stop offset="1" style={{ stopColor: CYAN, stopOpacity: 0 }} />
                </radialGradient>

                <filter id={id("nodeGlow")} x="-300%" y="-300%" width="700%" height="700%">
                    <feGaussianBlur stdDeviation="4.5" result="b" />
                    <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                <clipPath id={id("cerebrumClip")}>
                    <path d={FRONTAL} />
                    <path d={PARIETAL} />
                    <path d={TEMPORAL} />
                    <path d={OCCIPITAL} />
                </clipPath>
                <clipPath id={id("frontalClip")}>
                    <path d={FRONTAL} />
                </clipPath>
                <clipPath id={id("parietalClip")}>
                    <path d={PARIETAL} />
                </clipPath>
                <clipPath id={id("temporalClip")}>
                    <path d={TEMPORAL} />
                </clipPath>
                <clipPath id={id("occipitalClip")}>
                    <path d={OCCIPITAL} />
                </clipPath>
                <clipPath id={id("cerebellumClip")}>
                    <path d={CEREBELLUM} />
                </clipPath>
                <clipPath id={id("stemClip")}>
                    <path d={STEM} />
                </clipPath>
            </defs>

            <ellipse cx="316" cy="250" rx="352" ry="286" style={{ fill: `url(#${id("halo")})` }} />

            {/* ---- cerebellum + brainstem, behind the hemisphere ---- */}
            {renderSubRegion("stem", STEM)}
            {renderSubRegion("cerebellum", CEREBELLUM)}

            {/* ---- cerebrum ---- */}
            {LOBES.map(({ region, d }) => renderLobe(region, d))}

            {/* outer silhouette sits above the lobe seams */}
            <path
                d={CEREBRUM_OUTLINE}
                fill="none"
                pointerEvents="none"
                style={{ stroke: CYAN, strokeOpacity: 0.92 }}
                strokeWidth={2}
                strokeLinejoin="round"
            />

            {/* ---- neural mesh, clipped to the cerebrum ---- */}
            <g clipPath={`url(#${id("cerebrumClip")})`} pointerEvents="none">
                <g fill="none" style={{ stroke: CYAN, strokeOpacity: 0.26 }} strokeWidth={0.75}>
                    {LINKS.map((d, i) => (
                        <path key={`link-${i}`} d={d} />
                    ))}
                </g>

                <g fill="none" strokeWidth={1.8} strokeLinecap="round" style={{ stroke: CYAN }}>
                    {PULSE_LINKS.map((index, order) => (
                        <path
                            key={`pulse-${index}`}
                            d={LINKS[index]}
                            pathLength={300}
                            className="brain-pulse"
                            style={{ strokeOpacity: 0.8, animationDelay: `${order * 0.6}s` }}
                        />
                    ))}
                </g>

                <g style={{ fill: CYAN }}>
                    {NODES.map(([cx, cy, r], i) => (
                        <circle key={`node-${i}`} cx={cx} cy={cy} r={r} fillOpacity={0.72} />
                    ))}
                    <circle
                        cx="330"
                        cy="196"
                        r="3.6"
                        fillOpacity={0.95}
                        filter={`url(#${id("nodeGlow")})`}
                    />
                </g>
                <circle cx="330" cy="196" r="7.5" fill="none" style={{ stroke: CYAN, strokeOpacity: 0.3 }} strokeWidth={0.9} />
                <circle cx="330" cy="196" r="14" fill="none" style={{ stroke: CYAN, strokeOpacity: 0.12 }} strokeWidth={0.9} />
            </g>

            {/* subcortical mesh */}
            <g clipPath={`url(#${id("cerebellumClip")})`} pointerEvents="none" style={{ fill: CYAN }}>
                {CEREBELLUM_NODES.map(([cx, cy, r], i) => (
                    <circle key={`cn-${i}`} cx={cx} cy={cy} r={r} fillOpacity={0.6} />
                ))}
            </g>
            <g clipPath={`url(#${id("stemClip")})`} pointerEvents="none" style={{ fill: CYAN }}>
                {STEM_NODES.map(([cx, cy, r], i) => (
                    <circle key={`sn-${i}`} cx={cx} cy={cy} r={r} fillOpacity={0.6} />
                ))}
            </g>

            {/* ---- labels ---- */}
            <g
                className="hidden xl:block"
                fontFamily="var(--font-mono, ui-monospace), monospace"
                fontSize={11}
                letterSpacing={1.7}
                style={{ fill: CYAN }}
            >
                {BRAIN_REGIONS.map((region) => {
                    const l = LABELS[region];
                    const active = activeRegion === region;
                    return (
                        <g
                            key={`label-${region}`}
                            className="transition-opacity duration-300"
                            style={{ opacity: active ? 1 : 0.6, cursor: "pointer" }}
                            {...bind(region)}
                        >
                            <text
                                x={l.x}
                                y={l.y}
                                textAnchor={l.anchor}
                                style={{ fontWeight: active ? 600 : 400 }}
                            >
                                {labels[region].toUpperCase()}
                            </text>
                            <path
                                d={l.leader}
                                fill="none"
                                style={{ stroke: CYAN, strokeOpacity: active ? 0.7 : 0.3 }}
                                strokeWidth={0.9}
                            />
                            <circle cx={l.dot[0]} cy={l.dot[1]} r={active ? 2.6 : 1.8} style={{ fill: CYAN }} />
                        </g>
                    );
                })}
            </g>
        </svg>
    );
}
