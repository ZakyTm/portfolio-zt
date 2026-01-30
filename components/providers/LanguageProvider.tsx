"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "fr";

interface LanguageContextType {
    language: Language;
    toggleLanguage: () => void;
    t: (en: string, fr: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");

    // Persist language preference
    useEffect(() => {
        const saved = localStorage.getItem("portfolio-language") as Language;
        if (saved && (saved === "en" || saved === "fr")) {
            setLanguage(saved);
        }
    }, []);

    const toggleLanguage = () => {
        const newLang = language === "en" ? "fr" : "en";
        setLanguage(newLang);
        localStorage.setItem("portfolio-language", newLang);
    };

    // Simple translation helper for inline strings
    const t = (en: string, fr: string) => (language === "en" ? en : fr);

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
