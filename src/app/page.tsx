import HomePage from "@/components/Pages/Home/HomePage";
import React from "react";

export const metadata = {
  title: "Rhinon: AI Chatbot & All-in-One Customer Growth Platform",
  description:
    "Meet the AI system that unifies chat, CRM and support. Capture leads, resolve queries and grow faster",
  keywords: [
    "AI Chatbot Platform",
    "Customer Growth Automation",
    "AI Customer Support",
    "Conversational AI",
    "Chatbot for Business",
    "AI CRM Integration",
    "Automated Lead Capture",
    "Customer Engagement Tools",
    "AI Sales Assistant",
    "AI Support System",
    "Omnichannel Chatbot",
    "Rhinon AI Chatbot",
    "Rhinon Customer Platform",
    "AI Support Automation",
    "AI Helpdesk Software",
    "Smart Campaign Triggers",
    "AI-driven CRM",
    "AI Business Growth",
    "Chatbot Automation Platform",
    "AI Website Chat Assistant",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinon.tech",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Rhinon – AI Chatbot & Customer Growth Automation Platform",
    description:
      "Meet the AI system that unifies chat, CRM and support. Capture leads, resolve queries and grow faster",
    url: "https://rhinon.tech",
    siteName: "Rhinon Tech",
    publishedTime: "2025-05-06T20:45:15+05:30",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAUJ3VUEKBOHUJYGFF%2F20251104%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20251104T012437Z&X-Amz-Expires=3600&X-Amz-Signature=9e78b5b3dac4c794a740973351899ecf6d3c6d09092ddbaa93c42daf1095a267&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject",
        width: 1200,
        height: 630,
        alt: "Rhinon – AI Chatbot & Growth Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhinon – AI Chatbot for Customer Support & Business Growth",
    description:
      "Meet the AI system that unifies chat, CRM and support. Capture leads, resolve queries and grow faster",
    images: ["https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIAUJ3VUEKBOHUJYGFF%2F20251104%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20251104T012437Z&X-Amz-Expires=3600&X-Amz-Signature=9e78b5b3dac4c794a740973351899ecf6d3c6d09092ddbaa93c42daf1095a267&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject"],
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/rhinontech/posts/?feedView=all",
    instagram: "https://www.instagram.com/rhinontech?igsh=MWo0NTkycHVxMTVubA==",
    youtube: "https://www.youtube.com/@RhinonTech",
  },
};

export default function Page() {
  return <HomePage />;
}
