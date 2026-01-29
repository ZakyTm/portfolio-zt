"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLMotionProps<"section"> {
    id?: string;
    title?: string;
    subtitle?: string;
    centered?: boolean;
    fullHeight?: boolean;
}

/**
 * ZT Brand Section Component
 * 
 * Wrapper for page sections with consistent spacing,
 * optional header, and entrance animations.
 * 
 * @example
 * // Basic section
 * <Section id="about" title="About Me">
 *   <p>Section content...</p>
 * </Section>
 * 
 * // With subtitle
 * <Section 
 *   id="work" 
 *   title="My Work"
 *   subtitle="A selection of projects I've worked on"
 * >
 *   <ProjectGrid />
 * </Section>
 * 
 * // Centered content (for hero sections)
 * <Section centered fullHeight>
 *   <HeroContent />
 * </Section>
 * 
 * // Without header
 * <Section id="skills">
 *   <SkillsContent />
 * </Section>
 */
export function Section({
    id,
    title,
    subtitle,
    centered = false,
    fullHeight = false,
    className,
    children,
    ...props
}: SectionProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className={cn(
                // Vertical padding
                "py-16 md:py-24",
                // Full height option
                fullHeight && "min-h-screen flex items-center",
                className
            )}
            {...props}
        >
            <div
                className={cn(
                    "container mx-auto px-6",
                    centered && "text-center"
                )}
            >
                {/* Section Header */}
                {(title || subtitle) && (
                    <div className={cn("mb-12", centered && "max-w-2xl mx-auto")}>
                        {title && (
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                viewport={{ once: true }}
                                className="text-3xl md:text-4xl font-bold text-foreground"
                            >
                                {title}
                            </motion.h2>
                        )}
                        {subtitle && (
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="mt-4 text-lg text-muted-foreground"
                            >
                                {subtitle}
                            </motion.p>
                        )}
                    </div>
                )}

                {/* Section Content */}
                {children}
            </div>
        </motion.section>
    );
}

/**
 * Section Divider - Visual separator between sections
 */
export function SectionDivider({ className }: { className?: string }) {
    return (
        <div className={cn("container mx-auto px-6", className)}>
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
    );
}
