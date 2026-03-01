import HomePage from "@/components/Pages/Home/HomePage";
import React from "react";

export const metadata = {
  title: "saleszium: AI Chatbot & All-in-One Customer Growth Platform",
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
    "Saleszium AI Chatbot",
    "Saleszium Customer Platform",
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
    canonical: "https://saleszium.com",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Saleszium – AI Chatbot & Customer Growth Automation Platform",
    description:
      "Meet the AI system that unifies chat, CRM and support. Capture leads, resolve queries and grow faster",
    url: "https://saleszium.com",
    siteName: "Saleszium",
    publishedTime: "2025-05-06T20:45:15+05:30",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "Saleszium – AI Chatbot & Growth Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleszium – AI Chatbot for Customer Support & Business Growth",
    description:
      "Meet the AI system that unifies chat, CRM and support. Capture leads, resolve queries and grow faster",
    images: ["https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png"],
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/rhinontech/posts/?feedView=all",
    instagram: "https://www.instagram.com/rhinontech?igsh=MWo0NTkycHVxMTVubA==",
    youtube: "https://www.youtube.com/@RhinonTech",
  },
};

export default function Page() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Saleszium",
    "url": "https://saleszium.com",
    "description": "AI Chatbot & All-in-One Customer Growth Platform",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://saleszium.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <HomePage />
    </>
  );
}
