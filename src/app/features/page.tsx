import Features from "@/components/Pages/Features/Features";
import React from "react";

export const metadata = {
  title: "Saleszium Features – AI Chatbot, CRM, and Customer Growth Tools",
  description:
    "Discover Saleszium's AI chatbot features: automated chat, CRM integration, and smart support tools to scale your business engagement.",
  keywords: [
    "AI Chatbot Features",
    "Saleszium Features",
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
    canonical: "https://saleszium.com/features",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Saleszium Features – AI Chatbot, CRM, and Customer Growth Tools",
    description:
      "Discover how Saleszium's AI chatbot, CRM, and automation tools work together to capture leads, resolve customer queries, and drive faster growth.",
    url: "https://saleszium.com/features",
    siteName: "Saleszium",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "Saleszium Features – AI Chatbot Platform and CRM Integration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleszium Features – AI Chatbot, CRM, and Growth Automation Tools",
    description:
      "See how Saleszium empowers businesses with AI chatbots, CRM automation, and customer engagement tools designed to help you grow smarter.",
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
    "@type": "SoftwareApplication",
    "name": "Saleszium AI Chatbot",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "AI chatbot platform with CRM integration and customer support automation",
    "operatingSystem": "Web-based"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Features />
    </>
  );
};

export default page;
