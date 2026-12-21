"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Full-bleed iframe for the standalone 3D sims. Re-mounts on language change so
 * the sim picks up the new locale from its query string.
 */
export default function SimFrame({ src, title }: { src: string; title: string }) {
    const { language } = useLanguage();

    return (
        <iframe
            key={language}
            src={`${src}?lang=${language}`}
            title={title}
            className="h-full w-full border-0"
            allow="fullscreen"
            loading="eager"
        />
    );
}
