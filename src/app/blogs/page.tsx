
import BlogsPage from "@/components/Pages/Blogs/BlogsPage";
import React from "react";

export const metadata = {
    title: "Rhinon Tech Blog – AI Chatbot Insights, Tips & Industry News",
    description:
        "Explore expert insights on AI chatbots, customer support automation, and conversational AI. Learn best practices, trends, and strategies to transform your customer experience.",
    keywords: [
        "AI Chatbot Blog",
        "Customer Support Insights",
        "Conversational AI Tips",
        "Chatbot Best Practices",
        "AI Technology News",
        "Customer Experience Blog",
        "Automation Strategies",
        "Rhinon Tech Blog",
        "AI Support Trends",
        "Chatbot Integration Guide",
        "Multilingual Chatbot",
        "WhatsApp Business Automation",
        "Customer Service ROI",
        "AI Design Principles",
    ],
    robots:
        "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
    alternates: {
        canonical: "https://rhinon.tech/blogs",
    },
    openGraph: {
        locale: "en_GB",
        type: "website",
        title: "Rhinon Tech Blog – AI Chatbot Insights & Customer Support Tips",
        description:
            "Discover expert insights on AI chatbots, automation strategies, and customer support best practices. Stay ahead with the latest trends in conversational AI.",
        url: "https://rhinon.tech/blogs",
        siteName: "Rhinon Tech",
        images: [
            {
                url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
                width: 1200,
                height: 630,
                alt: "Rhinon Tech Blog – AI Chatbot and Customer Support Insights",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Rhinon Tech Blog – AI Chatbot Insights & Industry Trends",
        description:
            "Expert insights on AI chatbots, customer support automation, and conversational AI best practices from the Rhinon Tech team.",
        images: [
            "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        ],
    },
    socialLinks: {
        linkedin: "https://www.linkedin.com/company/rhinontech/posts/?feedView=all",
        instagram: "https://www.instagram.com/rhinontech?igsh=MWo0NTkycHVxMTVubA==",
        youtube: "https://www.youtube.com/@RhinonTech",
    },
};

const page = () => {
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Rhinon Tech Blog",
        "description": "Expert insights on AI chatbots and customer support automation",
        "url": "https://rhinon.tech/blogs",
        "publisher": {
            "@type": "Organization",
            "name": "Rhinon Tech",
            "logo": {
                "@type": "ImageObject",
                "url": "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png"
            }
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <BlogsPage />
        </>
    );
};

export default page;
