"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
    hover?: boolean;
    glow?: boolean;
}

/**
 * ZT Brand Card Component
 * 
 * Elevated surface for containing content. Uses brand design tokens
 * for consistent styling across the portfolio.
 * 
 * @example
 * // Basic card
 * <Card>
 *   <h3>Project Title</h3>
 *   <p>Description...</p>
 * </Card>
 * 
 * // Card with hover effect
 * <Card hover>
 *   <ProjectContent />
 * </Card>
 * 
 * // Card with glow on hover
 * <Card hover glow>
 *   <FeaturedProject />
 * </Card>
 * 
 * // Static card (no hover)
 * <Card hover={false}>
 *   <StaticContent />
 * </Card>
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ hover = true, glow = false, className, children, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                whileHover={
                    hover
                        ? {
                            scale: 1.02,
                            ...(glow && {
                                boxShadow: "0 0 30px rgba(139, 92, 246, 0.2)",
                            }),
                        }
                        : undefined
                }
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={cn(
                    // Base styles
                    "rounded-xl border border-border bg-card text-card-foreground",
                    // Padding
                    "p-6",
                    // Transitions for non-motion properties
                    "transition-colors duration-200",
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = "Card";

/**
 * Card Header - For title area
 */
export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn("flex flex-col space-y-1.5 pb-4", className)}
            {...props}
        />
    );
}

/**
 * Card Title - Main heading
 */
export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cn(
                "text-xl font-semibold leading-none tracking-tight text-foreground",
                className
            )}
            {...props}
        />
    );
}

/**
 * Card Description - Subheading or description
 */
export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

/**
 * Card Content - Main content area
 */
export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("", className)} {...props} />;
}

/**
 * Card Footer - Action buttons area
 */
export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn("flex items-center pt-4", className)}
            {...props}
        />
    );
}
