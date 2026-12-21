"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps extends HTMLMotionProps<"div"> {
  title?: string;
  description?: string;
  tags?: string[];
  category?: string;
  link?: string;
  github?: string;
  index?: number;
}

export function ProjectCard({
  className,
  children,
  title,
  description,
  tags,
  category,
  link,
  github,
  index,
  ...props
}: ProjectCardProps) {

  // If children are provided, execute legacy behavior (for backward compatibility if needed)
  if (children) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={cn(
          "rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 overflow-hidden flex flex-col h-full project-card opacity-0",
          "transition-all duration-300",
          "hover:border-primary/30 hover:bg-card/90 hover:shadow-lg hover:shadow-primary/10 group",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  // New structured usage
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "rounded-xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 overflow-hidden flex flex-col h-full project-card opacity-0",
        "transition-all duration-300",
        "hover:border-primary/30 hover:bg-card/90 hover:shadow-lg hover:shadow-primary/10 group",
        className
      )}
      {...props}
    >
      {/* Category Badge */}
      {category && (
        <div className="mb-4">
          <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
            {category}
          </span>
        </div>
      )}

      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      {tags && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-card/60 text-muted-foreground border border-border/60">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex gap-3 mt-auto pt-4 border-t border-border/60">
        {link && link !== "#" && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
        {github && github !== "#" && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <Github size={14} /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
}
