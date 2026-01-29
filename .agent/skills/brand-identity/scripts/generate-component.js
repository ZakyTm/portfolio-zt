/**
 * ZT Component Generator Script
 * 
 * Run: node generate-component.js ComponentName [options]
 * 
 * Options:
 *   --type=ui|section|layout    Component type (default: ui)
 *   --motion                    Include Framer Motion (default: true for ui)
 *   --no-motion                 Skip Framer Motion
 * 
 * Examples:
 *   node generate-component.js Button --type=ui
 *   node generate-component.js Hero --type=section
 *   node generate-component.js Footer --type=layout
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
const componentName = args[0];

if (!componentName) {
    console.error('Error: Please provide a component name');
    console.log('Usage: node generate-component.js ComponentName [options]');
    process.exit(1);
}

// Parse options
const options = {
    type: 'ui',
    motion: true,
};

args.slice(1).forEach(arg => {
    if (arg.startsWith('--type=')) {
        options.type = arg.split('=')[1];
    } else if (arg === '--no-motion') {
        options.motion = false;
    } else if (arg === '--motion') {
        options.motion = true;
    }
});

// Determine output directory
const outputDirs = {
    ui: 'components/ui',
    section: 'components/sections',
    layout: 'components/layout',
};

const outputDir = outputDirs[options.type] || 'components/ui';

// Generate component template
function generateTemplate(name, type, useMotion) {
    const templates = {
        ui: generateUIComponent,
        section: generateSectionComponent,
        layout: generateLayoutComponent,
    };

    const generator = templates[type] || templates.ui;
    return generator(name, useMotion);
}

function generateUIComponent(name, useMotion) {
    if (useMotion) {
        return `"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface ${name}Props extends HTMLMotionProps<"div"> {
  // Add your props here
}

/**
 * ZT Brand ${name} Component
 * 
 * @example
 * <${name}>Content</${name}>
 */
export function ${name}({ className, children, ...props }: ${name}Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        // Base styles
        "rounded-lg border border-border bg-card p-4",
        // Transitions
        "transition-colors duration-200",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
`;
    }

    return `import { cn } from "@/lib/utils";

interface ${name}Props extends React.HTMLAttributes<HTMLDivElement> {
  // Add your props here
}

/**
 * ZT Brand ${name} Component
 * 
 * @example
 * <${name}>Content</${name}>
 */
export function ${name}({ className, children, ...props }: ${name}Props) {
  return (
    <div
      className={cn(
        // Base styles
        "rounded-lg border border-border bg-card p-4",
        // Transitions
        "transition-colors duration-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
`;
}

function generateSectionComponent(name) {
    return `"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";

interface ${name}Props {
  // Add your props here
}

/**
 * ZT ${name} Section
 * 
 * @example
 * <${name} />
 */
export function ${name}({}: ${name}Props) {
  return (
    <Section
      id="${name.toLowerCase()}"
      title="${name}"
      subtitle="Add your subtitle here"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Section content */}
        <p className="text-muted-foreground">
          Add your content here.
        </p>
      </motion.div>
    </Section>
  );
}
`;
}

function generateLayoutComponent(name) {
    return `"use client";

import { cn } from "@/lib/utils";

interface ${name}Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * ZT ${name} Layout Component
 * 
 * @example
 * <${name}>
 *   <Content />
 * </${name}>
 */
export function ${name}({ children, className }: ${name}Props) {
  return (
    <div className={cn("bg-background text-foreground", className)}>
      {children}
    </div>
  );
}
`;
}

// Create directory if it doesn't exist
const fullPath = path.join(process.cwd(), outputDir);
if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
}

// Generate and write file
const template = generateTemplate(componentName, options.type, options.motion);
const filePath = path.join(fullPath, `${componentName}.tsx`);

if (fs.existsSync(filePath)) {
    console.error(`Error: ${filePath} already exists`);
    process.exit(1);
}

fs.writeFileSync(filePath, template);

console.log(`✅ Created ${options.type} component: ${filePath}`);
console.log(`
Next steps:
1. Edit ${componentName}.tsx to add your component logic
2. Import the component: import { ${componentName} } from "@/${outputDir}/${componentName}"
3. Use the component: <${componentName}>Content</${componentName}>
`);
