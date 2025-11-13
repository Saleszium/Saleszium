import Features from "@/components/Pages/Features/Features";
import React from "react";

export const metadata = {
  title: "Rhinon Features – AI Chatbot, CRM, and Customer Growth Tools",
  description:
    "Explore Rhinon’s powerful features – from AI-driven chat automation to CRM integration and smart customer support. Everything your business needs to scale engagement and growth in one platform.",
  keywords: [
    "AI Chatbot Features",
    "Rhinon Features",
    "AI Customer Growth Platform",
    "CRM and Chatbot Integration",
    "AI Support Tools",
    "Customer Automation Features",
    "Business Chat Automation",
    "AI Sales Assistant Tools",
    "Omnichannel Support Platform",
    "AI Growth Software",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinon.tech/features",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Rhinon Features – AI Chatbot, CRM, and Customer Growth Tools",
    description:
      "Discover how Rhinon’s AI chatbot, CRM, and automation tools work together to capture leads, resolve customer queries, and drive faster growth.",
    url: "https://rhinon.tech/features",
    siteName: "Rhinon Tech",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "Rhinon Features – AI Chatbot Platform and CRM Integration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhinon Features – AI Chatbot, CRM, and Growth Automation Tools",
    description:
      "See how Rhinon empowers businesses with AI chatbots, CRM automation, and customer engagement tools designed to help you grow smarter.",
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
  return <Features />;
};

export default page;
