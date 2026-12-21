"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowUpRight,
    Brain,
    Briefcase,
    Check,
    Copy,
    FileText,
    Github,
    Globe,
    Layers,
    Linkedin,
    Mail,
    Map,
    Moon,
    Search,
    Sun,
    User,
    Workflow,
    X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

export const OPEN_COMMAND_EVENT = "zt:open-command";

/** Open the palette from anywhere without prop drilling. */
export function openCommandPalette() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(OPEN_COMMAND_EVENT));
    }
}

// Module-scoped so the clipboard confirmation timer never taints render values.
let clipboardTimer: number | null = null;

type CommandGroup = "navigate" | "actions" | "external";

interface CommandItem {
    key: string;
    group: CommandGroup;
    label: string;
    hint?: string;
    icon: React.ReactNode;
    run: () => void;
    keywords?: string;
}

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const [copied, setCopied] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const router = useRouter();
    const pathname = usePathname();
    const { resolvedTheme, setTheme } = useTheme();
    const { language, toggleLanguage } = useLanguage();
    const content = getContent(language);
    const t = content.command;

    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setOpen((prev) => !prev);
            }
        };
        const onOpen = () => setOpen(true);
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener(OPEN_COMMAND_EVENT, onOpen);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener(OPEN_COMMAND_EVENT, onOpen);
        };
    }, []);

    useEffect(() => {
        if (!open) {
            setQuery("");
            setActive(0);
            return;
        }
        document.body.style.overflow = "hidden";
        const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
        return () => {
            window.clearTimeout(focusTimer);
            document.body.style.overflow = "";
        };
    }, [open]);

    useEffect(() => {
        return () => {
            if (clipboardTimer) window.clearTimeout(clipboardTimer);
        };
    }, []);

    const go = useCallback(
        (hash: string) => {
            close();
            if (pathname === "/") {
                window.setTimeout(() => {
                    document
                        .querySelector(hash)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 80);
            } else {
                router.push(`/${hash}`);
            }
        },
        [close, pathname, router]
    );

    const copyEmail = useCallback(() => {
        const email = content.social.email;
        const markCopied = () => {
            setCopied(true);
            if (clipboardTimer) window.clearTimeout(clipboardTimer);
            clipboardTimer = window.setTimeout(() => setCopied(false), 2200);
        };
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(email).then(markCopied).catch(markCopied);
        } else {
            markCopied();
        }
    }, [content.social.email]);

    const isDark = resolvedTheme !== "light";

    const items = useMemo<CommandItem[]>(() => {
        const { nav } = content;
        return [
            {
                key: "about",
                group: "navigate",
                label: nav.about,
                hint: "01",
                icon: <User size={14} />,
                run: () => go("#about"),
            },
            {
                key: "skills",
                group: "navigate",
                label: nav.skills,
                hint: "02",
                icon: <Layers size={14} />,
                run: () => go("#skills"),
            },
            {
                key: "work",
                group: "navigate",
                label: nav.work,
                hint: "03",
                icon: <Briefcase size={14} />,
                run: () => go("#work"),
            },
            {
                key: "process",
                group: "navigate",
                label: t.process,
                hint: "04",
                icon: <Workflow size={14} />,
                run: () => go("#process"),
            },
            {
                key: "cortex",
                group: "navigate",
                label: t.cortex,
                hint: "/brain",
                icon: <Brain size={14} />,
                run: () => {
                    close();
                    router.push("/brain");
                },
            },
            {
                key: "atlas",
                group: "navigate",
                label: t.atlas,
                hint: "/algeria",
                icon: <Map size={14} />,
                run: () => {
                    close();
                    router.push("/algeria");
                },
            },
            {
                key: "blog",
                group: "navigate",
                label: nav.blog,
                hint: "/blog",
                icon: <FileText size={14} />,
                run: () => {
                    close();
                    router.push("/blog");
                },
            },
            {
                key: "contact",
                group: "navigate",
                label: nav.contact,
                hint: "05",
                icon: <Mail size={14} />,
                run: () => go("#contact"),
            },
            {
                key: "copy-email",
                group: "actions",
                label: copied ? t.copied : t.copyEmail,
                icon: copied ? <Check size={14} /> : <Copy size={14} />,
                run: copyEmail,
            },
            {
                key: "theme",
                group: "actions",
                label: isDark ? t.themeLight : t.themeDark,
                icon: isDark ? <Sun size={14} /> : <Moon size={14} />,
                run: () => {
                    setTheme(isDark ? "light" : "dark");
                    close();
                },
            },
            {
                key: "language",
                group: "actions",
                label: t.language,
                icon: <Globe size={14} />,
                run: () => {
                    toggleLanguage();
                    close();
                },
            },
            {
                key: "resume",
                group: "actions",
                label: t.resume,
                icon: <FileText size={14} />,
                run: () => {
                    window.open(
                        language === "fr" ? "/cv/resume_fr.pdf" : "/cv/resume_en.pdf",
                        "_blank",
                        "noopener,noreferrer"
                    );
                    close();
                },
            },
            {
                key: "github",
                group: "external",
                label: "GitHub",
                hint: "github.com/ZakyTm",
                icon: <Github size={14} />,
                run: () => {
                    window.open(content.social.github, "_blank", "noopener,noreferrer");
                    close();
                },
            },
            {
                key: "linkedin",
                group: "external",
                label: "LinkedIn",
                hint: "linkedin.com/in/zakaria-toumi",
                icon: <Linkedin size={14} />,
                run: () => {
                    window.open(content.social.linkedin, "_blank", "noopener,noreferrer");
                    close();
                },
            },
        ];
    }, [close, content, copied, copyEmail, go, isDark, language, router, setTheme, t, toggleLanguage]);

    const q = query.trim().toLowerCase();
    const filtered = useMemo(
        () =>
            items.filter(
                (item) =>
                    !q ||
                    item.label.toLowerCase().includes(q) ||
                    item.hint?.toLowerCase().includes(q) ||
                    item.keywords?.toLowerCase().includes(q)
            ),
        [items, q]
    );

    useEffect(() => {
        setActive(0);
    }, [q, open]);

    useEffect(() => {
        if (!open) return;
        const row = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
        row?.scrollIntoView({ block: "nearest" });
    }, [active, open]);

    const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActive((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActive((prev) =>
                filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
            );
        } else if (event.key === "Enter") {
            event.preventDefault();
            filtered[active]?.run();
        } else if (event.key === "Escape") {
            event.preventDefault();
            close();
        }
    };

    const groupOrder: CommandGroup[] = ["navigate", "actions", "external"];
    const groupLabels: Record<CommandGroup, string> = {
        navigate: t.navigate,
        actions: t.actions,
        external: t.external,
    };

    let rowIndex = -1;

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[10vh] pb-10 sm:pt-[14vh] bg-background/70 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) close();
                    }}
                    role="dialog"
                    aria-modal="true"
                    aria-label={t.open}
                >
                    <motion.div
                        className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-2xl shadow-black/40"
                        initial={{ opacity: 0, y: -14, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.985 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3.5">
                            <Search size={16} className="shrink-0 text-primary" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                onKeyDown={onInputKeyDown}
                                placeholder={t.placeholder}
                                aria-label={t.placeholder}
                                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={close}
                                aria-label={t.close}
                                className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            >
                                <X size={14} />
                            </button>
                        </div>

                        <div ref={listRef} className="max-h-[56vh] overflow-y-auto py-2">
                            {filtered.length === 0 && (
                                <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                                    {t.empty}
                                </p>
                            )}

                            {groupOrder.map((group) => {
                                const groupItems = filtered.filter((item) => item.group === group);
                                if (!groupItems.length) return null;
                                return (
                                    <div key={group} className="mb-1 last:mb-0">
                                        <p className="px-4 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
                                            {groupLabels[group]}
                                        </p>
                                        {groupItems.map((item) => {
                                            rowIndex += 1;
                                            const index = rowIndex;
                                            const isActive = index === active;
                                            return (
                                                <button
                                                    key={item.key}
                                                    type="button"
                                                    data-index={index}
                                                    onMouseMove={() => setActive(index)}
                                                    onClick={item.run}
                                                    className={cn(
                                                        "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors",
                                                        isActive
                                                            ? "bg-primary/10 text-foreground"
                                                            : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                                                    )}
                                                >
                                                    <span className="flex min-w-0 items-center gap-3">
                                                        <span
                                                            className={cn(
                                                                "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border",
                                                                isActive
                                                                    ? "border-primary/40 bg-primary/15 text-primary"
                                                                    : "border-border/60 bg-secondary/40 text-muted-foreground"
                                                            )}
                                                        >
                                                            {item.icon}
                                                        </span>
                                                        <span className="truncate">{item.label}</span>
                                                    </span>
                                                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                                                        {item.hint}
                                                        <ArrowUpRight size={12} className={isActive ? "opacity-100" : "opacity-0"} />
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex items-center justify-between border-t border-border/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                            <span>{t.hintClose}</span>
                            <span>{t.hintOpen}</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
