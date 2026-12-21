import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { siteContent } from "@/lib/content";
import { Calendar, Clock, Tag, ArrowRight, PenLine } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
    title: "Blog | Zakaria Toumi",
    description: "Thoughts on technology, development, and interesting discoveries.",
};

export default function BlogPage() {
    const posts = getAllPosts();
    const { blog } = siteContent;

    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground">
            <Navbar />

            <section className="pt-32 pb-24">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <p className="text-primary font-medium tracking-widest uppercase mb-4 text-sm">
                            Thoughts & Discoveries
                        </p>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                            {blog.title}
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            {blog.description}
                        </p>
                    </div>

                    {/* Posts Grid */}
                    {posts.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {posts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group"
                                >
                                    <article className="h-full p-6 rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm hover:border-primary/50 hover:bg-card/90 transition-all duration-300">
                                        {/* Image placeholder */}
                                        {post.image && (
                                            <div className="w-full h-40 mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Tags */}
                                        {post.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {post.tags.slice(0, 3).map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary flex items-center gap-1"
                                                    >
                                                        <Tag size={10} />
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                        {/* Title */}
                                        <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                            {post.title}
                                        </h2>

                                        {/* Description */}
                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                            {post.description}
                                        </p>

                                        {/* Meta */}
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground/70">
                                            <span className="flex items-center gap-1">
                                                <Calendar size={12} />
                                                {new Date(post.date).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock size={12} />
                                                {post.readingTime}
                                            </span>
                                        </div>

                                        {/* Read more arrow */}
                                        <div className="mt-4 flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                            Read more <ArrowRight size={14} />
                                        </div>
                                    </article>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        // Empty state
                        <div className="text-center py-20">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                                <PenLine size={32} className="text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3">No posts yet</h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Blog posts will appear here. Add your first post by creating an
                                MDX file in <code className="text-primary">content/blog/</code>
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
