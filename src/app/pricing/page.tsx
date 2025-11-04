import PricingComponent from "@/components/Pages/Pricing/PricingPage";
import React from "react";

export const metadata = {
  title: "Rhinon Pricing: Affordable AI Chatbot & Customer Growth Plans",
  description:
    "Explore Rhinon's flexible pricing plans for AI-powered chat, CRM, and customer support automation. Choose the plan that fits your business needs and scale with smart AI tools.",
  keywords: [
    "AI Chatbot Pricing",
    "Chatbot Subscription Plans",
    "AI CRM Pricing",
    "Customer Growth Platform Pricing",
    "Rhinon Pricing Plans",
    "Rhinon Subscription",
    "Affordable Chatbot Solutions",
    "AI Chatbot Cost for Business",
    "Rhinon Plans and Packages",
    "AI Customer Support Pricing",
    "Conversational AI Pricing",
    "Rhinon AI Platform Pricing",
    "Best Chatbot Pricing 2025",
    "SaaS Chatbot Pricing",
    "AI Automation Pricing",
    "AI CRM Subscription Plans",
    "Business Chatbot Plans",
    "AI Customer Engagement Pricing",
    "Chatbot Software Pricing Comparison",
    "AI Customer Experience Platform Pricing",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinon.tech/pricing",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Rhinon Pricing – AI Chatbot & Growth Automation Plans",
    description:
      "Compare Rhinon's AI chatbot and automation pricing plans. From startups to enterprises, choose the right plan for customer engagement, CRM, and support automation.",
    url: "https://rhinon.tech/pricing",
    siteName: "Rhinon Tech",
    publishedTime: "2025-05-06T20:45:15+05:30",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAUJ3VUEKBOHUJYGFF%2F20251104%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20251104T012437Z&X-Amz-Expires=3600&X-Amz-Signature=9e78b5b3dac4c794a740973351899ecf6d3c6d09092ddbaa93c42daf1095a267&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject",
        width: 1200,
        height: 630,
        alt: "Rhinon Pricing – AI Chatbot & Growth Automation Plans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Rhinon Pricing – Flexible AI Chatbot & CRM Plans for All Businesses",
    description:
      "Find the perfect Rhinon plan for your business. Start free or upgrade for advanced AI chatbot, CRM, and customer automation features to boost growth.",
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

export default function Page() {
  return <PricingComponent />;
}
