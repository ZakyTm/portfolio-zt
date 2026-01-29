# ZT Tech Stack Guidelines

This document defines the technologies that MUST be used and those that are FORBIDDEN when building ZT projects.

---

## Required Technologies

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14+ (App Router) | React framework, SSR, routing |
| **React** | 18+ | UI components |
| **TypeScript** | 5+ | Type safety |

### Styling
| Technology | Version | Purpose |
|------------|---------|---------|
| **Tailwind CSS** | 3.4+ | Utility-first CSS |
| **CSS Variables** | - | Theme/token management |

### Animation
| Technology | Version | Purpose |
|------------|---------|---------|
| **Framer Motion** | 11+ | Declarative animations |

### Icons
| Technology | Version | Purpose |
|------------|---------|---------|
| **Lucide React** | Latest | SVG icon library |

### Typography
| Font | Weight | Usage |
|------|--------|-------|
| **Inter** | 400-700 | Headings and body text |
| **JetBrains Mono** | 400 | Code blocks |

---

## Forbidden Technologies

### DO NOT USE - Layout/Grid
| ❌ Forbidden | Why | ✅ Use Instead |
|--------------|-----|----------------|
| Bootstrap | Conflicts with Tailwind, bloated | Tailwind grid/flex |
| CSS Grid frameworks | Unnecessary with Tailwind | Tailwind grid utilities |

### DO NOT USE - Styling
| ❌ Forbidden | Why | ✅ Use Instead |
|--------------|-----|----------------|
| Styled-components | CSS-in-JS conflicts with Tailwind | Tailwind utility classes |
| Emotion | Same as above | Tailwind |
| Plain CSS files | Hard to maintain tokens | Tailwind + CSS variables |
| SASS/SCSS | Unnecessary complexity | Tailwind |
| CSS Modules | Fragmenting styles | Tailwind |

### DO NOT USE - JavaScript Libraries
| ❌ Forbidden | Why | ✅ Use Instead |
|--------------|-----|----------------|
| jQuery | Modern React doesn't need it | React hooks |
| Lodash | Use native methods | Native JS/TS |
| Moment.js | Deprecated, heavy | date-fns or native Intl |

### DO NOT USE - Icons
| ❌ Forbidden | Why | ✅ Use Instead |
|--------------|-----|----------------|
| Font Awesome | Heavy, different style | Lucide React |
| Material Icons | Different design language | Lucide React |
| Icon fonts | Poor performance | Lucide React SVGs |

### DO NOT USE - Animations
| ❌ Forbidden | Why | ✅ Use Instead |
|--------------|-----|----------------|
| jQuery animations | Not needed with Framer | Framer Motion |
| GreenSock (GSAP) | Too complex for our needs | Framer Motion |
| Animate.css | Class-based, limited control | Framer Motion |

---

## Project Structure

```
project/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles + CSS variables
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Modal.tsx
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   └── Projects.tsx
│   └── layout/             # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/                    # Utilities and helpers
│   └── utils.ts
├── public/                 # Static assets
│   ├── fonts/
│   └── images/
├── tailwind.config.ts      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

---

## Component Patterns

### Button Variants

```tsx
// components/ui/Button.tsx
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "default" | "secondary" | "ghost" | "outline" | "destructive";
  size?: "sm" | "default" | "lg";
}

const variants = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  default: "h-10 px-4",
  lg: "h-12 px-6 text-lg",
};

export function Button({
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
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
```

### Card Pattern

```tsx
// components/ui/Card.tsx
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
}

export function Card({ hover = true, className, children, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02 } : undefined}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "rounded-xl border border-border bg-card p-6 text-card-foreground",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
```

### Badge Pattern

```tsx
// components/ui/Badge.tsx
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

const variants = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  outline: "border border-border text-foreground",
};

export function Badge({ variant = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
```

---

## Animation Standards

### Transition Defaults

```tsx
// Standard transition for micro-interactions
const defaultTransition = {
  duration: 0.2,
  ease: "easeOut",
};

// Page transitions
const pageTransition = {
  duration: 0.3,
  ease: "easeInOut",
};

// Staggered children
const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
```

### Hover Effects

```tsx
// Subtle scale (preferred)
<motion.div whileHover={{ scale: 1.02 }} />

// Glow effect for special elements
<motion.div 
  whileHover={{ 
    boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)" 
  }} 
/>

// Y movement for text links
<motion.a whileHover={{ y: -2 }} />
```

### Enter Animations

```tsx
// Fade up (default for sections)
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

// Usage with viewport trigger
<motion.div
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
  variants={fadeUp}
/>
```

---

## Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## Utility Function

```typescript
// lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Required packages:**
```bash
npm install clsx tailwind-merge
```
