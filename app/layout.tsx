import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/effects/CustomCursor";
import LoadingScreen from "@/components/effects/LoadingScreen";
import ThreeBackground from "@/components/effects/ThreeBackground";
import CommandPalette from "@/components/ui/CommandPalette";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains",
});
const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const siteTitle = "Zakaria Toumi — Systems, Full-Stack & AI/ML Engineer";
const siteDescription =
    "Systems & Network Administrator and Full-Stack Developer specializing in infrastructure, automation, and AI/ML. Based in Algeria.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteTitle,
        template: "%s | Zakaria Toumi",
    },
    description: siteDescription,
    keywords: [
        "Zakaria Toumi",
        "Full-Stack Developer",
        "Systems Administrator",
        "Network Administrator",
        "AI/ML Engineer",
        "Automation Engineer",
        "Next.js",
        "React",
        "DevOps",
        "Algeria",
    ],
    authors: [{ name: "Zakaria Toumi", url: "https://github.com/ZakyTm" }],
    creator: "Zakaria Toumi",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        alternateLocale: ["fr_FR"],
        url: "/",
        siteName: "Zakaria Toumi",
        title: siteTitle,
        description: siteDescription,
        images: [
            {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: siteTitle,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteTitle,
        description: siteDescription,
        images: ["/opengraph-image"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={cn(
                    "min-h-screen bg-background font-sans antialiased",
                    inter.variable,
                    jetbrainsMono.variable,
                    playfair.variable
                )}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <LanguageProvider>
                        <SmoothScroll>
                            <ThreeBackground />
                            <LoadingScreen />
                            <CustomCursor />
                            <CommandPalette />
                            {children}
                        </SmoothScroll>
                    </LanguageProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
