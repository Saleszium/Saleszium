"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getAllBlogPosts } from "@/lib/blogData";
import BlogCard from "./BlogCard";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function BlogsPage() {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const blogPosts = getAllBlogPosts();

    useEffect(() => {
        if (!titleRef.current || !descriptionRef.current) return;

        // Title animation
        const titleSplit = new SplitText(titleRef.current, { type: "chars" });
        gsap.fromTo(
            titleSplit.chars,
            {
                willChange: "opacity, transform",
                filter: "blur(8px)",
                opacity: 0,
                yPercent: 50,
            },
            {
                delay: 0.2,
                opacity: 1,
                filter: "blur(0px)",
                yPercent: 0,
                stagger: 0.02,
                duration: 0.75,
                ease: "power1",
            }
        );

        // Description animation
        gsap.to(descriptionRef.current, {
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            delay: 0.6,
        });

        return () => {
            titleSplit.revert();
        };
    }, []);

    useEffect(() => {
        if (!gridRef.current) return;

        const cards = gridRef.current.querySelectorAll(".blog-card");

        cards.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    opacity: 0,
                    y: 50,
                    filter: "blur(8px)",
                },
                {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.6,
                    delay: 0.8 + index * 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        once: true,
                    },
                }
            );
        });
    }, []);

    return (
        <section className="w-full flex pt-[15vh] pb-[10vh] overflow-visible relative">
            {/* Background Elements */}
            <div
                className="absolute top-0 right-0 w-[50vw] h-[60vh] z-0"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255, 255, 255, 0.01) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.01) 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, #010101 10%, #010101 90%, transparent), linear-gradient(to bottom, transparent, #010101 10%, #010101 90%, transparent)",
                    WebkitMaskComposite: "destination-in",
                    maskImage:
                        "linear-gradient(to right, transparent, #010101 10%, #010101 90%, transparent), linear-gradient(to bottom, transparent, #010101 10%, #010101 90%, transparent)",
                    maskComposite: "intersect",
                }}
            />
            <div
                aria-hidden
                className="z-[2] absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block"
            >
                <div className="w-[40rem] h-[80rem] -translate-y-[300px] absolute right-0 top-0 rotate-45 rounded-full bg-[radial-gradient(60%_60%_at_50%_50%,hsla(0,0%,100%,.12)_0,hsla(0,0%,100%,.06)_40%,hsla(0,0%,100%,.02)_70%,transparent_100%)]" />
                <div className="h-[70rem] absolute right-0 top-0 w-64 rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,100%,.08)_0,hsla(0,0%,100%,.03)_60%,transparent_100%)] translate-x-[10%] -translate-y-[40%]" />
            </div>

            <div className="w-full h-full flex flex-col gap-[8vh] relative z-10">
                {/* Hero Section */}
                <div className="w-full mx-auto max-w-6xl px-4">
                    <div className="flex flex-col gap-6 text-center">
                        <h1
                            ref={titleRef}
                            className="bg-gradient-text-radial bg-clip-text text-transparent text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                        >
                            Insights & Innovation
                        </h1>
                        <p
                            ref={descriptionRef}
                            className="text-gray-300 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-0 blur-sm"
                        >
                            Explore expert insights on AI chatbots, customer support
                            automation, and the future of conversational AI
                        </p>
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="w-full mx-auto max-w-6xl px-4">
                    <div
                        ref={gridRef}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                    >
                        {blogPosts.map((post, index) => (
                            <BlogCard key={post.slug} post={post} index={index} />
                        ))}
                    </div>
                </div>

                {/* Empty State (if no posts) */}
                {blogPosts.length === 0 && (
                    <div className="w-full mx-auto max-w-6xl px-4 text-center py-20">
                        <p className="text-gray-400 text-xl">
                            No blog posts available yet. Check back soon!
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
