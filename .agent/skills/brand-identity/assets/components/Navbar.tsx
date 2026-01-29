"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface NavLink {
    href: string;
    label: string;
}

interface NavbarProps {
    links?: NavLink[];
    logo?: React.ReactNode;
    cta?: {
        label: string;
        href: string;
    };
}

const defaultLinks: NavLink[] = [
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
];

/**
 * ZT Brand Navbar Component
 * 
 * Responsive navigation with glassmorphism effect, mobile menu,
 * and scroll-based background change.
 * 
 * @example
 * // Default navigation
 * <Navbar />
 * 
 * // Custom links
 * <Navbar 
 *   links={[
 *     { href: "#about", label: "About" },
 *     { href: "#projects", label: "Projects" },
 *   ]}
 * />
 * 
 * // With custom logo
 * <Navbar logo={<Logo />} />
 * 
 * // With CTA button
 * <Navbar cta={{ label: "Resume", href: "/resume.pdf" }} />
 */
export function Navbar({
    links = defaultLinks,
    logo,
    cta = { label: "Resume", href: "/resume.pdf" }
}: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll for background change
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-b border-border"
                    : "bg-transparent"
            )}
        >
            <nav className="container mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
                >
                    {logo || "ZT"}
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    {cta && (
                        <li>
                            <Button variant="default" size="sm" asChild>
                                <a href={cta.href} target="_blank" rel="noopener noreferrer">
                                    {cta.label}
                                </a>
                            </Button>
                        </li>
                    )}
                </ul>

                {/* Mobile Menu Button */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden p-2 text-foreground"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.button>
            </nav>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="md:hidden bg-background border-b border-border overflow-hidden"
                    >
                        <ul className="container mx-auto px-6 py-4 space-y-4">
                            {links.map((link, index) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="block text-lg text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.li>
                            ))}
                            {cta && (
                                <motion.li
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: links.length * 0.05 }}
                                >
                                    <Button variant="default" className="w-full" asChild>
                                        <a href={cta.href} target="_blank" rel="noopener noreferrer">
                                            {cta.label}
                                        </a>
                                    </Button>
                                </motion.li>
                            )}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
