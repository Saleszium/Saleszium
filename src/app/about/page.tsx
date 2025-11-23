import About from "@/components/Pages/About/About";
import React from "react";

export const metadata = {
  title: "About Rhinon Tech – Innovating AI Chatbots & Customer Automation",
  description:
    "Learn about Rhinon Tech — transforming customer connections with AI. Discover our mission and technology powering smarter conversations.",
  keywords: [
    "About Rhinon Tech",
    "AI Chatbot Company",
    "AI Customer Automation",
    "Conversational AI Startup",
    "AI Business Solutions",
    "AI Technology Company",
    "Customer Experience Automation",
    "AI Support Innovation",
    "Intelligent Chat Systems",
    "Future of Customer Support",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinon.tech/about",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "About Rhinon Tech – Innovating AI Chatbots & Customer Automation",
    description:
      "Rhinon Tech builds AI-driven solutions that help businesses connect with customers intelligently. Learn our story, values, and commitment to redefining customer engagement.",
    url: "https://rhinon.tech/about",
    siteName: "Rhinon Tech",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "About Rhinon Tech – AI Chatbot Innovation Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Rhinon Tech – Innovating AI Chatbots & Customer Automation",
    description:
      "Get to know Rhinon Tech — the team and technology shaping the future of customer experience through AI automation and smart conversation tools.",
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
    "@type": "AboutPage",
    "name": "About Rhinon Tech",
    "description": "Learn about Rhinon Tech — transforming customer connections with AI",
    "url": "https://rhinon.tech/about"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <About />
    </>
  );
};

export default page;
