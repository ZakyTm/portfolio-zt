import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Process from "@/components/sections/Process";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import InteractiveBrain from "@/components/effects/InteractiveBrain";

export default function Home() {
    return (
        <>
            {/* Interactive Brain Intro */}
            <InteractiveBrain />

            {/* Main Portfolio Content */}
            <main className="flex min-h-screen flex-col bg-background text-foreground">
                <Navbar />
                <Hero />
                <About />
                <Skills />
                <Process />
                <Experience />
                <Projects />
                <Contact />
                <Footer />
            </main>
        </>
    );
}
