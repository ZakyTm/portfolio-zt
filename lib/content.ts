/**
 * Site Content Configuration (Bilingual)
 * =======================================
 * This file contains both English and French content.
 * Use the LanguageProvider to switch between them.
 */

import type { Language } from "@/components/providers/LanguageProvider";

// ============================================
// CONTENT STRUCTURE
// ============================================

const contentByLanguage = {
    en: {
        hero: {
            profileImage: "/images/portfolio-image.png",
            showProfileImage: true,
            name: "Zakaria Toumi",
            location: "Algeria",
            locationBadge: "ZT",
            animatedTitles: [
                "Zakaria Toumi",
                "Data Scientist",
                "Software Engineer",
                "Workflow Builder",
                "Full Stack Developer",
            ],
            description:
                "Building full-stack applications and automation workflows. Experience with deep learning, autoencoder-based anomaly detection, and end-to-end software development.",
            primaryCta: { text: "Let's Connect", href: "#contact" },
            secondaryCta: { text: "View Work", href: "#work" },
        },
        nav: {
            about: "About",
            skills: "Skills",
            work: "Work",
            blog: "Blog",
            contact: "Contact",
            resume: "Resume",
        },
        about: {
            title: "About Me",
            subtitle: "Passionate about building intelligent systems",
            summary:
                "Data Scientist and Full-Stack Developer specializing in fraud detection systems and machine learning pipelines. Master's graduate in Information Technology with experience in unsupervised deep learning, feature engineering, and end-to-end software development.",
        },
        skills: {
            title: "Skills",
            subtitle: "Technologies I work with",
        },
        experience: {
            title: "Experience",
            subtitle: "My professional journey",
        },
        projects: {
            title: "Work",
            subtitle: "Selected projects",
        },
        contact: {
            title: "Get In Touch",
            subtitle: "Let's build something together",
            cta: "Send Message",
        },
        social: {
            linkedin: "https://www.linkedin.com/in/zakaria-toumi-447608170/",
            github: "https://github.com/ZakyTm",
            email: "zakaria.toumi.zt@gmail.com",
        },
        experienceItems: [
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
                description: "Final Project: Database Query Optimization using Simulated Annealing",
            },
        ],
        projectsItems: [
            {
                id: 1,
                title: "Fraud Detection System",
                description: "Deep Learning based anomaly detection pipeline using autoencoders with custom feature engineering for telecom fraud detection.",
                tags: ["Python", "TensorFlow", "Scikit", "FastAPI"],
                category: "Machine Learning",
                link: "#",
                github: "#"
            },
            {
                id: 2,
                title: "IssersTools E-commerce",
                description: "Full-stack e-commerce platform handling 58-wilaya delivery, user auth, and product management.",
                tags: ["Next.js", "Supabase", "Tailwind", "Stripe"],
                category: "Full Stack",
                link: "#",
                github: "#"
            },
            {
                id: 3,
                title: "AI Voice Agent",
                description: "Real-time voice conversational agent with VAD and STT/TTS capabilities.",
                tags: ["Python", "LiveKit", "OpenAI", "WebRTC"],
                category: "Voice AI",
                link: "#",
                github: "#"
            },
            {
                id: 4,
                title: "Flutter App Portfolio",
                description: "Cross-platform mobile application showcase with smooth animations.",
                tags: ["Flutter", "Dart", "Firebase", "Android"],
                category: "Mobile",
                link: "#",
                github: "#"
            }
        ],
        skillCategories: [
            {
                title: "Machine Learning & AI",
                skills: [
                    "TensorFlow",
                    "PyTorch",
                    "Scikit-learn",
                    "Deep Autoencoders",
                    "SHAP",
                    "UMAP",
                    "Isolation Forest",
                    "K-means"
                ]
            },
            {
                title: "Software Development",
                skills: [
                    "Python",
                    "JavaScript",
                    "TypeScript",
                    "Java",
                    "React",
                    "Next.js",
                    "Vite",
                    "FastAPI",
                    "PostgreSQL",
                    "MySQL",
                    "Docker",
                    "Git"
                ]
            },
            {
                title: "Automation & DevOps",
                skills: [
                    "n8n Workflows",
                    "Landing Pages",
                    "CI/CD",
                    "Docker",
                    "Vercel",
                    "Netlify"
                ]
            },
            {
                title: "Voice AI",
                skills: [
                    "LiveKit",
                    "OpenAI API",
                    "STT/TTS",
                    "VAD",
                    "Real-time Communication"
                ]
            }
        ],
        blog: {
            enabled: true,
            title: "Blog",
            description: "Thoughts on technology, development, and interesting discoveries.",
        },
        meta: {
            title: "Zakaria Toumi | Full Stack Developer",
            description: "Full Stack Developer specializing in React, Next.js, and automation workflows. Based in Algeria.",
            keywords: ["Full Stack Developer", "Data Scientist", "React", "Next.js", "n8n", "Automation", "Algeria"],
        },
        brainRegions: {
            frontal: { title: "Frontal Lobe", skill: "Problem Solving & Architecture", desc: "Logic, planning, and strategic system design" },
            parietal: { title: "Parietal Lobe", skill: "Backend Engineering", desc: "Data structures, APIs, and computation" },
            temporal: { title: "Temporal Lobe", skill: "Machine Learning & AI", desc: "Pattern recognition, NLP, and predictive models" },
            occipital: { title: "Occipital Lobe", skill: "UI/UX & Visualization", desc: "Visual processing, design systems, and aesthetics" },
            cerebellum: { title: "Cerebellum", skill: "DevOps & Automation", desc: "Coordination, CI/CD pipelines, and workflows" },
            stem: { title: "Brain Stem", skill: "Core Infrastructure", desc: "Reliability, security, and low-level optimization" },
        },
        brainUI: {
            heading: "Interactive Neural Portfolio",
            instruction: "Hover over brain regions to explore skills",
            cta: "Enter Portfolio",
        },
    },
    fr: {
        hero: {
            profileImage: "/images/portfolio-image.png",
            showProfileImage: true,
            name: "Zakaria Toumi",
            location: "Algérie",
            locationBadge: "ZT",
            animatedTitles: [
                "Zakaria Toumi",
                "Data Scientist",
                "Ingénieur Logiciel",
                "Créateur de Workflows",
                "Développeur Full Stack",
            ],
            description:
                "Création d'applications full-stack et de workflows d'automatisation. Expérience en deep learning, détection d'anomalies par autoencodeur et développement logiciel complet.",
            primaryCta: { text: "Contactez-moi", href: "#contact" },
            secondaryCta: { text: "Voir Projets", href: "#work" },
        },
        nav: {
            about: "À Propos",
            skills: "Compétences",
            work: "Projets",
            blog: "Blog",
            contact: "Contact",
            resume: "CV",
        },
        about: {
            title: "À Propos",
            subtitle: "Passionné par la création de systèmes intelligents",
            summary:
                "Data Scientist et Développeur Full-Stack spécialisé dans les systèmes de détection de fraude et les pipelines de machine learning. Diplômé de Master en Technologies de l'Information avec une expérience en apprentissage profond non supervisé.",
        },
        skills: {
            title: "Compétences",
            subtitle: "Technologies avec lesquelles je travaille",
        },
        experience: {
            title: "Expérience",
            subtitle: "Mon parcours professionnel",
        },
        projects: {
            title: "Projets",
            subtitle: "Projets sélectionnés",
        },
        contact: {
            title: "Me Contacter",
            subtitle: "Construisons quelque chose ensemble",
            cta: "Envoyer un Message",
        },
        social: {
            linkedin: "https://www.linkedin.com/in/zakaria-toumi-447608170/",
            github: "https://github.com/ZakyTm",
            email: "zakaria.toumi.zt@gmail.com",
        },
        experienceItems: [
            {
                type: "work" as const,
                title: "Fondateur de Startup",
                organization: "Startup Technologique",
                period: "2025 – Présent",
                description: "Développement de solutions innovantes et services d'automatisation",
                highlights: [
                    "Applications full-stack évolutives",
                    "Workflows d'automatisation n8n pour clients",
                    "Landing pages avec automatisations intégrées",
                    "Développement produit et étude de marché",
                ],
            },
            {
                type: "work" as const,
                title: "Développeur Full-Stack",
                organization: "Freelance",
                period: "Nov 2025 – Jan 2026",
                description: "Plateforme E-commerce d'Outillage Industriel",
                highlights: [
                    "Site e-commerce complet pour outillage industriel",
                    "Système de livraison nationale couvrant 58 wilayas",
                    "Système de clés de licence personnalisé",
                ],
            },
            {
                type: "work" as const,
                title: "Stagiaire Data Scientist",
                organization: "Djezzy Télécommunications",
                period: "Fév 2025 – Juin 2025",
                description: "Système de Détection de Fraude Commerciale",
                highlights: [
                    "88,5% AUC-ROC avec Deep Autoencoder",
                    "26 caractéristiques personnalisées créées",
                    "Backend FastAPI + Frontend React",
                ],
            },
            {
                type: "education" as const,
                title: "Master en Technologies de l'Information",
                organization: "Université de Boumerdès",
                period: "2025",
                description: "Mémoire: Détection de Fraude dans les Télécommunications",
            },
            {
                type: "education" as const,
                title: "Licence en Systèmes d'Information",
                organization: "Université de Boumerdès",
                period: "2023",
                description: "Projet: Optimisation de Requêtes par Recuit Simulé",
            },
        ],
        projectsItems: [
            {
                id: 1,
                title: "Système de Détection de Fraude",
                description: "Pipeline de détection d'anomalies basé sur le Deep Learning utilisant des autoencodeurs pour les télécoms.",
                tags: ["Python", "TensorFlow", "Scikit", "FastAPI"],
                category: "Machine Learning",
                link: "#",
                github: "#"
            },
            {
                id: 2,
                title: "IssersTools E-commerce",
                description: "Plateforme e-commerce full-stack gérant la livraison dans 58 wilayas, l'authentification et gestion produits.",
                tags: ["Next.js", "Supabase", "Tailwind", "Stripe"],
                category: "Full Stack",
                link: "#",
                github: "#"
            },
            {
                id: 3,
                title: "Agent Vocal IA",
                description: "Agent conversationnel vocal temps réel avec capacités VAD et STT/TTS.",
                tags: ["Python", "LiveKit", "OpenAI", "WebRTC"],
                category: "IA Vocale",
                link: "#",
                github: "#"
            },
            {
                id: 4,
                title: "Portfolio App Flutter",
                description: "Vitrine d'application mobile multiplateforme avec animations fluides.",
                tags: ["Flutter", "Dart", "Firebase", "Android"],
                category: "Mobile",
                link: "#",
                github: "#"
            }
        ],
        skillCategories: [
            {
                title: "Machine Learning & AI",
                skills: [
                    "TensorFlow",
                    "PyTorch",
                    "Scikit-learn",
                    "Deep Autoencoders",
                    "SHAP",
                    "UMAP",
                    "Isolation Forest",
                    "K-means"
                ]
            },
            {
                title: "Développement Logiciel",
                skills: [
                    "Python",
                    "JavaScript",
                    "TypeScript",
                    "Java",
                    "React",
                    "Next.js",
                    "Vite",
                    "FastAPI",
                    "PostgreSQL",
                    "MySQL",
                    "Docker",
                    "Git"
                ]
            },
            {
                title: "Automatisation & DevOps",
                skills: [
                    "Workflows n8n",
                    "Landing Pages",
                    "CI/CD",
                    "Docker",
                    "Vercel",
                    "Netlify"
                ]
            },
            {
                title: "IA Vocale",
                skills: [
                    "LiveKit",
                    "API OpenAI",
                    "STT/TTS",
                    "VAD",
                    "Communication Temps Réel"
                ]
            }
        ],
        blog: {
            enabled: true,
            title: "Blog",
            description: "Réflexions sur la technologie, le développement et découvertes intéressantes.",
        },
        meta: {
            title: "Zakaria Toumi | Développeur Full Stack",
            description: "Développeur Full Stack spécialisé en React, Next.js et workflows d'automatisation. Basé en Algérie.",
            keywords: ["Développeur Full Stack", "Data Scientist", "React", "Next.js", "n8n", "Automatisation", "Algérie"],
        },
        brainRegions: {
            frontal: { title: "Lobe Frontal", skill: "Résolution de Problèmes & Architecture", desc: "Logique, planification et conception stratégique" },
            parietal: { title: "Lobe Pariétal", skill: "Ingénierie Backend", desc: "Structures de données, APIs et calcul" },
            temporal: { title: "Lobe Temporal", skill: "Machine Learning & IA", desc: "Reconnaissance de motifs, NLP et modèles prédictifs" },
            occipital: { title: "Lobe Occipital", skill: "UI/UX & Visualisation", desc: "Traitement visuel, systèmes de design et esthétique" },
            cerebellum: { title: "Cervelet", skill: "DevOps & Automatisation", desc: "Coordination, pipelines CI/CD et workflows" },
            stem: { title: "Tronc Cérébral", skill: "Infrastructure Core", desc: "Fiabilité, sécurité et optimisation bas niveau" },
        },
        brainUI: {
            heading: "Portfolio Neural Interactif",
            instruction: "Survolez les régions du cerveau pour explorer les compétences",
            cta: "Entrer dans le Portfolio",
        },
    },
};

// Helper function to get content by language
export function getContent(language: Language) {
    return contentByLanguage[language];
}

// Legacy export for backward compatibility (defaults to English)
export const siteContent = contentByLanguage.en;

// Type exports
export type SiteContent = typeof contentByLanguage.en;
export type ExperienceItem = SiteContent["experienceItems"][number];
