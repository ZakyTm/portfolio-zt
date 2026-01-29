"use client";

import { cn } from "../utils"
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "default" | "secondary" | "ghost" | "outline" | "destructive";
  size?: "sm" | "default" | "lg" | "icon";
  asChild?: boolean;
}

const variants = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
  destructive:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  default: "h-10 px-4",
  lg: "h-12 px-6 text-lg",
  icon: "h-10 w-10",
};

/**
 * ZT Brand Button Component
 * 
 * Uses design tokens for colors and consistent animation patterns.
 * All interactions follow the 200ms duration with easeOut easing.
 * 
 * @example
 * // Primary CTA
 * <Button variant="default">Get Started</Button>
 * 
 * // Secondary action
 * <Button variant="secondary">Learn More</Button>
 * 
 * // Ghost for navigation
 * <Button variant="ghost">About</Button>
 * 
 * // With icon
 * <Button variant="default">
 *   View Project <ArrowRight className="ml-2 w-4 h-4" />
 * </Button>
 */
export function Button({
  variant = "default",
  size = "default",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      disabled={disabled}
      className={cn(
        // Base styles
        "inline-flex items-center justify-center gap-2 rounded-md font-medium",
        // Transitions
        "transition-colors duration-200",
        // Focus states
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        // Disabled states
        "disabled:pointer-events-none disabled:opacity-50",
        // Variant and size
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
