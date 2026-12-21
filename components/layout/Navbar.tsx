"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, Globe, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";
import { openCommandPalette } from "@/components/ui/CommandPalette";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { language, toggleLanguage } = useLanguage();
    const content = getContent(language);

    const navItems = [
        { name: content.nav.about, path: "/#about" },
        { name: content.nav.skills, path: "/#skills" },
        { name: content.nav.work, path: "/#work" },
        { name: content.nav.cortex, path: "/brain" },
        { name: content.nav.atlas, path: "/algeria" },
        { name: content.nav.blog, path: "/blog" },
        { name: content.nav.contact, path: "/#contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
                "bg-background/60 backdrop-blur-md border border-border/60 rounded-full px-6 py-2 shadow-lg",
                scrolled && "bg-background/85 border-border/80 shadow-xl shadow-black/20"
            )}
        >
            <div className="flex items-center gap-6">
                <Link href="/" className="text-xl font-bold tracking-tighter hover:scale-105 transition-transform">
                    ZT<span className="text-primary">.</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                                "text-sm font-medium transition-colors whitespace-nowrap",
                                pathname === item.path
                                    ? "text-foreground"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <button
                        type="button"
                        onClick={openCommandPalette}
                        aria-label={content.command.open}
                        className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border/60 bg-card/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                        <Search size={12} />
                        Ctrl K
                    </button>

                    <div className="flex items-center gap-2 pl-2 border-l border-border/60">
                        {/* Resume/CV Button */}
                        <a
                            href={language === 'fr' ? "/cv/resume_fr.pdf" : "/cv/resume_en.pdf"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                        >
                            <FileText size={14} />
                            {content.nav.resume}
                        </a>

                        {/* Language Toggle */}
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-card/60 text-muted-foreground hover:bg-card/90 hover:text-foreground transition-colors"
                            aria-label="Toggle Language"
                        >
                            <Globe size={14} />
                            {language.toUpperCase()}
                        </button>

                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Menu Trigger (Simple icon for now) */}
                <button
                    className="lg:hidden p-1 text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <div className="absolute top-full left-1/2 mt-2 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 lg:hidden">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-2xl shadow-black/50"
                        >
                        <div className="flex flex-col p-4 gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className="text-lg font-medium py-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    openCommandPalette();
                                }}
                                className="flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-card/50 px-4 py-3 text-sm font-medium text-muted-foreground"
                            >
                                <span className="flex items-center gap-2">
                                    <Search size={16} /> {content.command.open}
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-wider">Ctrl K</span>
                            </button>
                            <div className="flex items-center gap-3 py-2 border-t border-border/60 pt-4">
                                {/* Resume/CV Button - Mobile */}
                                <a
                                    href={language === 'fr' ? "/cv/resume_fr.pdf" : "/cv/resume_en.pdf"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-primary/20 text-primary"
                                >
                                    <FileText size={16} />
                                    {content.nav.resume}
                                </a>

                                {/* Language Toggle - Mobile */}
                                <button
                                    onClick={toggleLanguage}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-card/60 text-muted-foreground"
                                >
                                    <Globe size={16} />
                                    {language.toUpperCase()}
                                </button>

                                <ThemeToggle />
                            </div>
                        </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </nav>
    );
}

function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full hover:bg-card text-foreground transition-colors"
            aria-label="Toggle Theme"
        >
            <div className="w-4 h-4 rounded-full bg-current" />
        </button>
    );
}
