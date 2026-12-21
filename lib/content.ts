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
                "Systems & Network Administrator",
                "Full-Stack Developer",
                "Automation Engineer",
                "AI/ML Engineer",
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
            cortex: "Cortex",
            atlas: "Atlas",
            blog: "Blog",
            contact: "Contact",
            resume: "Resume",
        },
        about: {
            title: "About Me",
            subtitle: "Passionate about building intelligent systems",
            summary:
                "Systems & Network Administrator and Full-Stack Developer specializing in infrastructure management, containerized deployments, and automation workflows. Master's graduate in Information Technology with experience in Linux administration, Docker orchestration, network configuration, and end-to-end software development.",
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
                title: "ML Engineer & Systems Intern",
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
            description: "Systems & Network Administrator and Full-Stack Developer specializing in infrastructure, automation, and AI/ML. Based in Algeria.",
            keywords: ["AI/ML Engineer", "Systems & Network Administrator", "React", "Next.js", "n8n", "Automation", "Algeria"],
        },
        command: {
            open: "Open command menu",
            placeholder: "Jump to a section or run a command…",
            empty: "No matching commands.",
            navigate: "Navigate",
            actions: "Actions",
            external: "External",
            close: "Close",
            hintClose: "ESC to close",
            hintOpen: "CTRL K anywhere",
            copyEmail: "Copy email address",
            copied: "Email copied to clipboard",
            themeDark: "Switch to dark",
            themeLight: "Switch to light",
            language: "Passer en français",
            resume: "Open résumé",
            cortex: "Cortex — 3D brain",
            atlas: "Atlas — Algeria in 3D",
            process: "How I work",
        },
        process: {
            eyebrow: "Process",
            title: "How I Work",
            subtitle: "From first call to a system that runs itself",
            intro: "Four stages, one thread: remove ambiguity until the next step becomes obvious.",
            stageLabel: "Stage",
            deliverables: "Deliverables",
            autoOn: "Auto-advance on",
            autoOff: "Auto-advance off",
            stages: [
                {
                    id: "frame",
                    label: "Frame",
                    tagline: "Understand before building",
                    description:
                        "I sit with the problem first — the users, the data, the constraints and what success actually looks like. Most bad software is a well-built answer to the wrong question.",
                    deliverables: [
                        "Scope and success criteria",
                        "Data and system audit",
                        "Risk and assumption list",
                    ],
                },
                {
                    id: "architect",
                    label: "Architect",
                    tagline: "Decide the shape, not the details",
                    description:
                        "Schema, contracts, failure modes, deployment target. I draw the system before writing it, so the hard decisions happen on paper instead of in production.",
                    deliverables: [
                        "Data model and API contracts",
                        "Infrastructure sketch",
                        "Build plan in thin slices",
                    ],
                },
                {
                    id: "build",
                    label: "Build",
                    tagline: "Ship slices, not epics",
                    description:
                        "Thin vertical slices, typed end to end, demoed early. Every increment runs on its own so feedback arrives while the code is still easy to change.",
                    deliverables: [
                        "Working increments",
                        "Typed API and UI layer",
                        "Review and iteration loop",
                    ],
                },
                {
                    id: "operate",
                    label: "Operate",
                    tagline: "Automate the boring parts",
                    description:
                        "Deploy, monitor, alert, document, hand over. A project is finished when it can run without me — pipelines, automations and a runbook that someone else can follow.",
                    deliverables: [
                        "CI/CD pipeline",
                        "n8n automations and alerts",
                        "Runbook and handover",
                    ],
                },
            ],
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
            instruction: "Hover or tap a region to see the skill behind it",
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
                "Systems & Network Administrator",
                "Développeur Full-Stack",
                "Ingénieur Automatisation",
                "Ingénieur IA/ML",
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
            cortex: "Cortex",
            atlas: "Atlas",
            blog: "Blog",
            contact: "Contact",
            resume: "CV",
        },
        about: {
            title: "À Propos",
            subtitle: "Passionné par la création de systèmes intelligents",
            summary:
                "Administrateur Systèmes & Réseaux et Développeur Full-Stack spécialisé dans la gestion d'infrastructure, les déploiements containerisés et les pipelines d'automatisation. Diplômé de Master en Technologies de l'Information avec une expérience en administration Linux et orchestration Docker.",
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
                title: "Stagiaire ML Engineer & Systèmes",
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
            description: "Administrateur Systèmes & Réseaux et Développeur Full-Stack spécialisé en infrastructure, automatisation et IA/ML. Basé en Algérie.",
            keywords: ["Ingénieur IA/ML", "Systems & Network Administrator", "React", "Next.js", "n8n", "Automatisation", "Algérie"],
        },
        command: {
            open: "Ouvrir le menu de commandes",
            placeholder: "Aller à une section ou lancer une commande…",
            empty: "Aucune commande correspondante.",
            navigate: "Navigation",
            actions: "Actions",
            external: "Externe",
            close: "Fermer",
            hintClose: "ESC pour fermer",
            hintOpen: "CTRL K partout",
            copyEmail: "Copier l'adresse e-mail",
            copied: "E-mail copié",
            themeDark: "Passer en sombre",
            themeLight: "Passer en clair",
            language: "Switch to English",
            resume: "Ouvrir le CV",
            cortex: "Cortex — cerveau 3D",
            atlas: "Atlas — Algérie en 3D",
            process: "Ma méthode",
        },
        process: {
            eyebrow: "Méthode",
            title: "Ma Méthode",
            subtitle: "Du premier appel à un système qui tourne seul",
            intro: "Quatre étapes, un fil conducteur : réduire l'ambiguïté jusqu'à ce que la suite devienne évidente.",
            stageLabel: "Étape",
            deliverables: "Livrables",
            autoOn: "Défilement auto activé",
            autoOff: "Défilement auto désactivé",
            stages: [
                {
                    id: "frame",
                    label: "Cadrer",
                    tagline: "Comprendre avant de construire",
                    description:
                        "Je commence par le problème — les utilisateurs, les données, les contraintes et ce que « réussi » veut dire. La plupart des mauvais logiciels sont une bonne réponse à la mauvaise question.",
                    deliverables: [
                        "Périmètre et critères de succès",
                        "Audit des données et du système",
                        "Liste des risques et hypothèses",
                    ],
                },
                {
                    id: "architect",
                    label: "Architecturer",
                    tagline: "Décider la forme, pas les détails",
                    description:
                        "Schéma, contrats, modes de défaillance, cible de déploiement. Je dessine le système avant de l'écrire, pour que les décisions difficiles se prennent sur papier plutôt qu'en production.",
                    deliverables: [
                        "Modèle de données et contrats d'API",
                        "Schéma d'infrastructure",
                        "Plan de construction en tranches",
                    ],
                },
                {
                    id: "build",
                    label: "Construire",
                    tagline: "Livrer des tranches, pas des épopées",
                    description:
                        "Des tranches verticales fines, typées de bout en bout, démontrées tôt. Chaque incrément tourne seul, donc le retour arrive pendant que le code est encore facile à changer.",
                    deliverables: [
                        "Incréments fonctionnels",
                        "Couche API et UI typée",
                        "Boucle de revue et d'itération",
                    ],
                },
                {
                    id: "operate",
                    label: "Exploiter",
                    tagline: "Automatiser ce qui est ennuyeux",
                    description:
                        "Déployer, surveiller, alerter, documenter, transmettre. Un projet est terminé quand il peut tourner sans moi — pipelines, automatisations et un runbook que quelqu'un d'autre peut suivre.",
                    deliverables: [
                        "Pipeline CI/CD",
                        "Automatisations et alertes n8n",
                        "Runbook et passation",
                    ],
                },
            ],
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
            instruction: "Survolez ou touchez une région pour révéler la compétence",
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
