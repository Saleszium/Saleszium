"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/lib/blogData";
import { Calendar, Clock, User } from "lucide-react";

interface BlogCardProps {
    post: BlogPost;
    index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
    return (
        <Link href={`/blogs/${post.slug}`}>
            <div
                className="blog-card group h-full flex flex-col bg-[#070707] rounded-[20px] overflow-hidden border border-white/10 transition-all duration-300 hover:scale-[1.02] hover:border-white/20 hover:shadow-[0_10px_40px_rgba(255,255,255,0.1)] cursor-pointer"
                style={{
                    boxShadow:
                        "inset 0 0 0 1px rgba(255,255,255,0.075), inset 0 0 5vw rgba(255,255,255,0.05)",
                }}
            >
                {/* Featured Image */}
                <div className="relative w-full h-[240px] overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent z-10" />
                    <Image
                        src={post.featuredImage}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1 text-xs font-medium bg-blue-900/90 text-white rounded-full backdrop-blur-sm border border-white/10">
                            {post.category}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-6 gap-4">
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-blue-400 transition-colors duration-300">
                        {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 text-sm line-clamp-3 flex-1">
                        {post.excerpt}
                    </p>

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
                        {/* Author */}
                        <div className="flex items-center gap-2">
                            <div className="relative w-6 h-6 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500">
                                <Image
                                    src={post.author.avatar}
                                    alt={post.author.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="text-xs text-gray-400">{post.author.name}</span>
                        </div>

                        {/* Date */}
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Calendar className="w-3 h-3" />
                            <span>
                                {new Date(post.publishedDate).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </span>
                        </div>

                        {/* Read Time */}
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime} min read</span>
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 3).map((tag, idx) => (
                            <span
                                key={idx}
                                className="px-2 py-1 text-xs text-gray-400 bg-white/5 rounded-md border border-white/5"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
}
