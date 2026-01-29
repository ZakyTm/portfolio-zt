export default function Footer() {
    return (
        <footer className="w-full py-6 mt-20 border-t border-border bg-background">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} Zakaria Toumi. All rights reserved.</p>
                <p>Crafted with Next.js, Tailwind & GSAP</p>
            </div>
        </footer>
    );
}
