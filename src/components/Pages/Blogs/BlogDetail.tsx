"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost, getRelatedPosts } from "@/lib/blogData";
import { Calendar, Clock, ArrowLeft, Share2, Twitter, Linkedin, Facebook, Link as LinkIcon } from "lucide-react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import BlogCard from "./BlogCard";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(SplitText);

interface BlogDetailProps {
    post: BlogPost;
}

export default function BlogDetail({ post }: BlogDetailProps) {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const relatedPosts = getRelatedPosts(post.slug, post.category);

    useEffect(() => {
        if (!titleRef.current) return;

        const titleSplit = new SplitText(titleRef.current, { type: "chars" });
        gsap.fromTo(
            titleSplit.chars,
            {
                opacity: 0,
                y: 20,
                filter: "blur(8px)",
            },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                stagger: 0.02,
                duration: 0.5,
                delay: 0.3,
                ease: "power2.out",
            }
        );

        return () => {
            titleSplit.revert();
        };
    }, []);

    useEffect(() => {
        if (!contentRef.current) return;

        gsap.fromTo(
            contentRef.current,
            {
                opacity: 0,
                y: 30,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: 0.5,
                ease: "power2.out",
            }
        );
    }, []);

    const handleShare = (platform: string) => {
        const url = `https://saleszium.com/blogs/${post.slug}`;
        const text = post.title;

        let shareUrl = "";
        switch (platform) {
            case "twitter":
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
                break;
            case "linkedin":
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
                break;
            case "facebook":
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case "copy":
                navigator.clipboard.writeText(url);
                alert("Link copied to clipboard!");
                return;
        }

        if (shareUrl) {
            window.open(shareUrl, "_blank", "width=600,height=400");
        }
    };

    return (
        <article className="w-full flex flex-col pt-[12vh] pb-[10vh] relative">
            {/* Background Elements */}
            <div
                className="absolute top-0 left-0 w-full h-[50vh] z-0 opacity-30"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255, 255, 255, 0.01) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.01) 1px, transparent 1px)",
                    backgroundSize: "50px 50px",
                }}
            />

            <div className="w-full mx-auto max-w-4xl px-4 relative z-10">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
                    <Link href="/" className="hover:text-white transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/blogs" className="hover:text-white transition-colors">
                        Blogs
                    </Link>
                    <span>/</span>
                    <span className="text-gray-500 line-clamp-1">{post.title}</span>
                </nav>

                {/* Back Button */}
                <Link href="/blogs">
                    <Button
                        variant="ghost"
                        className="mb-6 text-gray-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Blogs
                    </Button>
                </Link>

                {/* Category Badge */}
                <div className="mb-4">
                    <span className="px-4 py-2 text-sm font-medium bg-blue-900/90 text-white rounded-full backdrop-blur-sm border border-white/10">
                        {post.category}
                    </span>
                </div>

                {/* Title */}
                <h1
                    ref={titleRef}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                >
                    {post.title}
                </h1>

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10">
                    {/* Author */}
                    <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500">
                            <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-medium">{post.author.name}</span>
                            <span className="text-sm text-gray-400">{post.author.title}</span>
                        </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                            {new Date(post.publishedDate).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </span>
                    </div>

                    {/* Read Time */}
                    <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{post.readTime} min read</span>
                    </div>
                </div>

                {/* Featured Image */}
                <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-12 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                    <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Article Content */}
                <div
                    ref={contentRef}
                    className="prose prose-invert prose-lg max-w-none mb-12"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                    style={{
                        color: "#d1d5db",
                    }}
                />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-white/10">
                    {post.tags.map((tag, idx) => (
                        <span
                            key={idx}
                            className="px-3 py-1 text-sm text-gray-400 bg-white/5 rounded-md border border-white/5 hover:bg-white/10 transition-colors"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Share Buttons */}
                <div className="mb-12 pb-12 border-b border-white/10">
                    <h3 className="text-xl font-bold text-white mb-4">Share this article</h3>
                    <div className="flex flex-wrap gap-3">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleShare("twitter")}
                            className="gap-2"
                        >
                            <Twitter className="w-4 h-4" />
                            Twitter
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleShare("linkedin")}
                            className="gap-2"
                        >
                            <Linkedin className="w-4 h-4" />
                            LinkedIn
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleShare("facebook")}
                            className="gap-2"
                        >
                            <Facebook className="w-4 h-4" />
                            Facebook
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleShare("copy")}
                            className="gap-2"
                        >
                            <LinkIcon className="w-4 h-4" />
                            Copy Link
                        </Button>
                    </div>
                </div>

                {/* Author Bio */}
                <div className="mb-12 p-6 bg-[#070707] rounded-2xl border border-white/10">
                    <div className="flex items-start gap-4">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex-shrink-0">
                            <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-1">
                                {post.author.name}
                            </h3>
                            <p className="text-sm text-gray-400 mb-3">{post.author.title}</p>
                            <p className="text-gray-300 mb-4">{post.author.bio}</p>
                            {(post.author.social.twitter || post.author.social.linkedin) && (
                                <div className="flex gap-3">
                                    {post.author.social.twitter && (
                                        <a
                                            href={post.author.social.twitter}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Twitter className="w-5 h-5" />
                                        </a>
                                    )}
                                    {post.author.social.linkedin && (
                                        <a
                                            href={post.author.social.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-8">Related Articles</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedPosts.map((relatedPost, index) => (
                                <BlogCard key={relatedPost.slug} post={relatedPost} index={index} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Custom Styles for Article Content */}
            <style jsx global>{`
        .prose h2 {
          color: #ffffff;
          font-size: 2rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
          line-height: 1.3;
        }
        .prose h3 {
          color: #ffffff;
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .prose p {
          margin-bottom: 1.5rem;
          line-height: 1.8;
          color: #d1d5db;
        }
        .prose ul {
          margin-top: 1rem;
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
          list-style-type: disc;
        }
        .prose li {
          margin-bottom: 0.75rem;
          color: #d1d5db;
          line-height: 1.7;
        }
        .prose strong {
          color: #ffffff;
          font-weight: 600;
        }
        .prose a {
          color: #60a5fa;
          text-decoration: underline;
          transition: color 0.2s;
        }
        .prose a:hover {
          color: #93c5fd;
        }
      `}</style>
        </article>
    );
}
