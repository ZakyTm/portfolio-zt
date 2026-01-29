"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface TypewriterTextProps {
    titles: string[];
    className?: string;
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
    loop?: boolean; // If true, loops forever; if false, stops at last title
}

/**
 * TypewriterText Component
 * 
 * Creates a typewriter effect that cycles through titles,
 * typing each one, pausing, then deleting before the next.
 * By default, loops continuously forever.
 */
export default function TypewriterText({
    titles,
    className = "",
    typingSpeed = 80,
    deletingSpeed = 50,
    pauseDuration = 1500,
    loop = true, // Default: loop forever
}: TypewriterTextProps) {
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [titleIndex, setTitleIndex] = useState(0);
    const cursorRef = useRef<HTMLSpanElement>(null);

    const currentTitle = titles[titleIndex] || "";

    useEffect(() => {
        // Cursor blink animation
        if (cursorRef.current) {
            gsap.to(cursorRef.current, {
                opacity: 0,
                duration: 0.5,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
            });
        }
    }, []);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        if (!isDeleting) {
            // Typing
            if (displayText.length < currentTitle.length) {
                timeout = setTimeout(() => {
                    setDisplayText(currentTitle.slice(0, displayText.length + 1));
                }, typingSpeed);
            } else {
                // Finished typing - pause then start deleting
                timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, pauseDuration);
            }
        } else {
            // Deleting
            if (displayText.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayText(displayText.slice(0, -1));
                }, deletingSpeed);
            } else {
                // Finished deleting, move to next title
                setIsDeleting(false);
                // Loop back to start if at end
                setTitleIndex((prev) => (prev + 1) % titles.length);
            }
        }

        return () => clearTimeout(timeout);
    }, [
        displayText,
        isDeleting,
        currentTitle,
        titles.length,
        typingSpeed,
        deletingSpeed,
        pauseDuration,
        loop,
    ]);

    return (
        <span className={className}>
            {displayText}
            <span
                ref={cursorRef}
                className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
                style={{ verticalAlign: "text-bottom" }}
            />
        </span>
    );
}
