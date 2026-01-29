import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "secondary" | "outline" | "success" | "destructive";
}

const variants = {
    default: "bg-primary/10 text-primary border-primary/20",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border border-border bg-transparent text-foreground",
    success: "bg-green-500/10 text-green-500 border-green-500/20",
    destructive: "bg-destructive/10 text-destructive border-destructive/20",
};

/**
 * ZT Brand Badge Component
 * 
 * Used for tags, labels, and status indicators.
 * Follows brand color tokens and typography.
 * 
 * @example
 * // Technology tags
 * <Badge>React</Badge>
 * <Badge>TypeScript</Badge>
 * <Badge>Next.js</Badge>
 * 
 * // Status indicators
 * <Badge variant="success">Active</Badge>
 * <Badge variant="destructive">Error</Badge>
 * 
 * // Outline for subtle tags
 * <Badge variant="outline">Design</Badge>
 */
export function Badge({ variant = "default", className, ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                // Base styles
                "inline-flex items-center rounded-full border px-2.5 py-0.5",
                // Typography
                "text-xs font-medium",
                // Transitions
                "transition-colors duration-200",
                // Variant
                variants[variant],
                className
            )}
            {...props}
        />
    );
}
