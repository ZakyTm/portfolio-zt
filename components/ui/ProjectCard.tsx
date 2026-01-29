"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface ProjectCardProps extends HTMLMotionProps<"div"> {
  // Add your props here
}

/**
 * ZT Brand ProjectCard Component
 * 
 * @example
 * <ProjectCard>Content</ProjectCard>
 */
export function ProjectCard({ className, children, ...props }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        // Base styles
        "rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 overflow-hidden",
        // Transitions
        "transition-all duration-300",
        // Hover effects
        "hover:border-primary/30 hover:bg-white/10 hover:shadow-lg hover:shadow-primary/10 group",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
