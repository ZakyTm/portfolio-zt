import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const fadeInUp = (element: string | Element, delay: number = 0) => {
    return gsap.fromTo(
        element,
        {
            y: 50,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: delay,
            ease: "power3.out",
        }
    );
};

export const staggerReveal = (elements: string | Element[], delay: number = 0) => {
    return gsap.fromTo(
        elements,
        {
            y: 30,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            delay: delay,
            ease: "power2.out",
        }
    );
};

export const drawSVG = (pathElement: SVGPathElement, duration: number = 2) => {
    const length = pathElement.getTotalLength();

    gsap.set(pathElement, {
        strokeDasharray: length,
        strokeDashoffset: length,
    });

    return gsap.to(pathElement, {
        strokeDashoffset: 0,
        duration: duration,
        ease: "power2.inOut",
    });
};

export const pulseWilaya = (element: string | Element) => {
    return gsap.to(element, {
        scale: 1.5,
        opacity: 0,
        duration: 1.5,
        repeat: -1,
        ease: "power1.out"
    });
};
