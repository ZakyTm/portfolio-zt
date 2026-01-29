/**
 * Site Content Configuration
 * ===========================
 * Edit this file to update your website content without changing component code.
 * After editing, save and deploy to see changes live.
 */

export const siteContent = {
    // ============================================
    // HERO SECTION
    // ============================================
    hero: {
        // Profile Image - set to null or empty string to hide
        profileImage: "/images/profile.jpg",
        showProfileImage: true,

        // Your name
        name: "Zakaria Toumi",

        // Location (shown next to profile)
        location: "Algeria",
        locationBadge: "ZT", // Brand initials shown before location

        // Animated titles - these cycle through with typewriter effect
        // Loops continuously through all titles
        animatedTitles: [
            "Zakaria Toumi",
            "Data Scientist",
            "Software Engineer",
            "Workflow Builder",
            "Full Stack Developer",
        ],

        // Short bio/description
        description:
            "Building full-stack applications and automation workflows. Experience with deep learning, autoencoder-based anomaly detection, and end-to-end software development.",

        // CTA Buttons
        primaryCta: {
            text: "Let's Connect",
            href: "#contact",
        },
        secondaryCta: {
            text: "View Work",
            href: "#work",
        },
    },

    // ============================================
    // SOCIAL LINKS
    // ============================================
    social: {
        linkedin: "https://www.linkedin.com/in/zakaria-toumi-447608170/",
        github: "https://github.com/ZakyTm",
        email: "zakaria.toumi@example.com", // Update with your email
    },

    // ============================================
    // EXPERIENCE & EDUCATION
    // ============================================
    experience: [
        {
            type: "work" as const,
            title: "Startup Founder",
            organization: "Building Tech Startup",
            period: "2025 – Present",
            description: "Developing innovative solutions and automation services",
            highlights: [
                "Building scalable full-stack applications",
                "n8n automation workflows for clients",
                "Landing pages with integrated automations",
                "Product development and market research",
            ],
        },
        {
            type: "work" as const,
            title: "Full-Stack Developer",
            organization: "Freelance",
            period: "Nov 2025 – Jan 2026",
            description: "Industrial Tools E-commerce Platform",
            highlights: [
                "Complete e-commerce website for industrial tools retail",
                "Nationwide delivery system covering 58 wilayas",
                "Custom license key system for product authentication",
            ],
        },
        {
            type: "work" as const,
            title: "Master's Thesis Research",
            organization: "University of Boumerdes",
            period: "Jul 2025 – Sep 2025",
            description: "Deep Learning for Anomaly Detection in Telecommunications",
            highlights: [
                "Developed Autoencoder-based detection system",
                "Achieved 88.5% AUC-ROC performance",
            ],
        },
        {
            type: "work" as const,
            title: "Data Scientist Intern",
            organization: "Djezzy Telecommunications",
            period: "Feb 2025 – Jun 2025",
            description: "Commercial Fraud Detection System",
            highlights: [
                "88.5% AUC-ROC using Deep Autoencoder",
                "Engineered 26 custom features for fraud detection",
                "FastAPI backend + React frontend prototype",
            ],
        },
        {
            type: "education" as const,
            title: "Master's in Information Technology",
            organization: "University of Boumerdes",
            period: "2025",
            description: "Thesis: Commercial Fraud Detection in Telecommunications",
        },
        {
            type: "education" as const,
            title: "Bachelor's in Information Systems",
            organization: "University of Boumerdes",
            period: "2023",
            description:
                "Final Project: Database Query Optimization using Simulated Annealing",
        },
    ],

    // ============================================
    // BLOG SETTINGS
    // ============================================
    blog: {
        enabled: true,
        title: "Blog",
        description: "Thoughts on technology, development, and interesting discoveries.",
    },

    // ============================================
    // SEO & META
    // ============================================
    meta: {
        title: "Zakaria Toumi | Full Stack Developer",
        description:
            "Full Stack Developer specializing in React, Next.js, and automation workflows. Based in Algeria.",
        keywords: [
            "Full Stack Developer",
            "Data Scientist",
            "React",
            "Next.js",
            "n8n",
            "Automation",
            "Algeria",
        ],
    },
};

// Type exports for TypeScript support
export type SiteContent = typeof siteContent;
export type ExperienceItem = (typeof siteContent.experience)[number];
