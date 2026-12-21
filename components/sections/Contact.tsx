"use client";

import { useRef, useState } from "react";
import { Send, MapPin, Mail, Github, Linkedin, AlertCircle } from "lucide-react";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { getContent } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error" | "fallback";

const LABELS = {
    en: {
        intro:
            "Have an idea for a machine learning project or need a full-stack solution? I'm currently available for new projects.",
        emailLabel: "Email Me",
        locationLabel: "Location",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailFieldLabel: "Email",
        emailPlaceholder: "your@email.com",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your project...",
        sending: "Sending...",
        sent: "Message Sent!",
        error: "Something went wrong. Please try again or email me directly.",
        fallback:
            "Opening your email app so the message isn't lost. You can also email me directly.",
        sendAnother: "Send another message",
    },
    fr: {
        intro:
            "Une idée de projet machine learning ou besoin d'une solution full-stack ? Je suis disponible pour de nouveaux projets.",
        emailLabel: "M'écrire",
        locationLabel: "Localisation",
        nameLabel: "Nom",
        namePlaceholder: "Votre nom",
        emailFieldLabel: "E-mail",
        emailPlaceholder: "vous@email.com",
        messageLabel: "Message",
        messagePlaceholder: "Parlez-moi de votre projet...",
        sending: "Envoi en cours...",
        sent: "Message envoyé !",
        error: "Une erreur est survenue. Réessayez ou écrivez-moi directement.",
        fallback:
            "Ouverture de votre application e-mail pour ne pas perdre le message. Vous pouvez aussi m'écrire directement.",
        sendAnother: "Envoyer un autre message",
    },
} as const;

export default function Contact() {
    const [status, setStatus] = useState<Status>("idle");
    const [feedback, setFeedback] = useState<string>("");
    const formRef = useRef<HTMLFormElement>(null);
    const { language } = useLanguage();
    const content = getContent(language);
    const labels = LABELS[language];

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");
        setFeedback("");

        const formData = new FormData(e.currentTarget);
        const payload = {
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            message: String(formData.get("message") ?? ""),
            company: String(formData.get("company") ?? ""),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = (await res.json().catch(() => ({}))) as {
                ok?: boolean;
                code?: string;
                message?: string;
                fallbackEmail?: string;
            };

            if (res.ok && data.ok) {
                setStatus("success");
                formRef.current?.reset();
                return;
            }

            if (data.code === "not_configured") {
                const mail = data.fallbackEmail || content.social.email;
                const subject = encodeURIComponent(`Portfolio contact — ${payload.name}`);
                const body = encodeURIComponent(
                    `${payload.message}\n\n— ${payload.name} (${payload.email})`
                );
                window.location.href = `mailto:${mail}?subject=${subject}&body=${body}`;
                setStatus("fallback");
                setFeedback(labels.fallback);
                return;
            }

            setStatus("error");
            setFeedback(data.message || labels.error);
        } catch {
            setStatus("error");
            setFeedback(labels.error);
        }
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
                        {labels.intro}
                    </p>

                    <div className="space-y-6">
                        <a href={`mailto:${content.social.email}`} className="flex items-center gap-4 group">
                            <div className="p-4 rounded-full bg-card/60 border border-border/60 group-hover:bg-primary/15 group-hover:border-primary/30 transition-all duration-300">
                                <Mail size={24} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm text-muted-foreground font-medium mb-1">{labels.emailLabel}</h4>
                                <span className="text-lg font-medium text-foreground">{content.social.email}</span>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 group">
                            <div className="p-4 rounded-full bg-card/60 border border-border/60 group-hover:bg-primary/15 group-hover:border-primary/30 transition-all duration-300">
                                <MapPin size={24} className="text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm text-muted-foreground font-medium mb-1">{labels.locationLabel}</h4>
                                <span className="text-lg font-medium text-foreground">Boumerdes, Algeria</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-10">
                        <a
                            href={content.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full border border-border/60 bg-card/60 text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href={content.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-full border border-border/60 bg-card/60 text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md p-8 shadow-2xl">
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                        {/* Honeypot: hidden from humans, tempting to bots */}
                        <div className="hidden" aria-hidden="true">
                            <label htmlFor="company">Company</label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-foreground/80">{labels.nameLabel}</label>
                                <input
                                    required
                                    type="text"
                                    id="name"
                                    name="name"
                                    minLength={2}
                                    maxLength={100}
                                    className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/70 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
                                    placeholder={labels.namePlaceholder}
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-foreground/80">{labels.emailFieldLabel}</label>
                                <input
                                    required
                                    type="email"
                                    id="email"
                                    name="email"
                                    maxLength={200}
                                    className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/70 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all placeholder:text-muted-foreground/50"
                                    placeholder={labels.emailPlaceholder}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-foreground/80">{labels.messageLabel}</label>
                            <textarea
                                required
                                id="message"
                                name="message"
                                rows={4}
                                minLength={10}
                                maxLength={5000}
                                className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border/70 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none placeholder:text-muted-foreground/50"
                                placeholder={labels.messagePlaceholder}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === "submitting" || status === "success"}
                            className={
                                "w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-primary-foreground disabled:cursor-not-allowed " +
                                (status === "success"
                                    ? "bg-success text-success-foreground"
                                    : "bg-primary hover:bg-primary/90 active:scale-[0.98] shadow-lg shadow-primary/25")
                            }
                        >
                            {status === "submitting" ? (
                                labels.sending
                            ) : status === "success" ? (
                                labels.sent
                            ) : (
                                <>{content.contact.cta} <Send size={18} /></>
                            )}
                        </button>

                        {feedback && (
                            <p
                                role="alert"
                                aria-live="polite"
                                className={
                                    "flex items-start gap-2 text-sm " +
                                    (status === "error" ? "text-destructive" : "text-muted-foreground")
                                }
                            >
                                {status === "error" && <AlertCircle size={16} className="mt-0.5 shrink-0" />}
                                <span>{feedback}</span>
                            </p>
                        )}

                        {status === "success" && (
                            <button
                                type="button"
                                onClick={() => {
                                    setStatus("idle");
                                    setFeedback("");
                                }}
                                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {labels.sendAnother}
                            </button>
                        )}
                    </form>
                </div>

            </div>
        </section>
    );
}
