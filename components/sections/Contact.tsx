"use client";

import { useRef, useState } from "react";
import { Send, MapPin, Mail, Github, Linkedin } from "lucide-react";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

export default function Contact() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const formRef = useRef<HTMLFormElement>(null);
    const { language } = useLanguage();
    const content = getContent(language);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");

        // Mock submission
        setTimeout(() => {
            setStatus("success");
            formRef.current?.reset();
        }, 1500);
    }

    return (
        <section id="contact" className="py-24 relative overflow-hidden">

            {/* Background elements */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full opacity-30 pointer-events-none" />

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start relative z-10">

                {/* Contact Info */}
                <div>
                    <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">{content.contact.title}</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{content.contact.subtitle}</h2>
                    <p className="text-muted-foreground text-lg mb-8 max-w-md leading-relaxed">
                        Have an idea for a machine learning project or need a full-stack solution?
                        I'm currently available for new projects.
                    </p>

                    <div className="space-y-6">
                        <a href="mailto:zakaria.toumi.zt@gmail.com" className="flex items-center gap-4 group">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/20 transition-all duration-300">
                                <Mail size={24} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm text-muted-foreground font-medium mb-1">Email Me</h4>
                                <span className="text-lg font-medium text-foreground">zakaria.toumi.zt@gmail.com</span>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 group">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/20 transition-all duration-300">
                                <MapPin size={24} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm text-muted-foreground font-medium mb-1">Location</h4>
                                <span className="text-lg font-medium text-foreground">Boumerdes, Algeria</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-10">
                        <a
                            href="https://www.linkedin.com/in/zakaria-toumi-447608170/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full border border-white/10 bg-white/5 text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="https://github.com/ZakyTm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full border border-white/10 bg-white/5 text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl">
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                                <input
                                    required
                                    type="text"
                                    id="name"
                                    className="w-full px-4 py-3 rounded-xl bg-black/20 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
                                    placeholder="Your name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
                                <input
                                    required
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 rounded-xl bg-black/20 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                            <textarea
                                required
                                id="message"
                                rows={4}
                                className="w-full px-4 py-3 rounded-xl bg-black/20 border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none placeholder:text-muted-foreground/50"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <button
                            disabled={status === "submitting" || status === "success"}
                            className={
                                "w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-white " +
                                (status === "success"
                                    ? "bg-green-600"
                                    : "bg-primary hover:bg-primary/90 active:scale-[0.98] shadow-lg shadow-primary/25")
                            }
                        >
                            {status === "submitting" ? (
                                "Sending..."
                            ) : status === "success" ? (
                                "Message Sent!"
                            ) : (
                                <>{content.contact.cta} <Send size={18} /></>
                            )}
                        </button>
                    </form>
                </div>

            </div>
        </section>
    );
}
