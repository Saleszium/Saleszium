import React from "react";

export const metadata = {
  title: "Refund Policy – Rhinon Tech | AI Chatbot & Automation Platform",
  description:
    "Read Rhinon Tech’s refund policy for AI chatbot and automation subscriptions. Learn about refund eligibility, non-refundable items, and our transparent process for refund requests.",
  keywords: [
    "Rhinon Refund Policy",
    "AI Chatbot Refund Policy",
    "Rhinon Tech Refunds",
    "Chatbot Subscription Refund",
    "SaaS Refund Policy",
    "AI Platform Refund Process",
    "Customer Support Refunds",
    "Automation Software Refund Policy",
    "Rhinon Terms and Refunds",
    "Rhinon Tech Payment Policy",
    "Refund Request Rhinon",
    "Rhinon Tech Cancellations",
    "Rhinon Subscription Refund",
    "Rhinon Billing Policy",
    "Refund Guidelines Rhinon Tech",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinon.tech/refund-policy",
  },
  openGraph: {
    locale: "en_GB",
    type: "website",
    title: "Refund Policy – Rhinon Tech | AI Chatbot & Automation Platform",
    description:
      "Review Rhinon Tech’s refund policy for AI chatbot subscriptions. Understand refund eligibility, non-refundable services, and the simple refund process.",
    url: "https://rhinon.tech/refund-policy",
    siteName: "Rhinon Tech",
    publishedTime: "2025-05-06T20:45:15+05:30",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "Rhinon Tech Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund Policy – Rhinon Tech | AI Chatbot & Automation Platform",
    description:
      "Learn about Rhinon Tech’s refund policy, eligibility terms, and refund process for AI chatbot subscriptions.",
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

export default function RefundPolicy() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Refund Policy - Rhinon Tech",
    "description": "Read Rhinon Tech's refund policy for AI chatbot and automation subscriptions",
    "author": {
      "@type": "Organization",
      "name": "Rhinon Tech"
    },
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
      <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto py-20">
          {/* Header */}
          <h1 className="text-4xl font-bold text-white mb-4">Refund Policy</h1>

          <p className="text-gray-300 mb-8">
            <span className="font-semibold text-white">Rhinon Tech</span> aims to
            provide transparent refund policies for its customers. Below are the
            terms that apply to refund eligibility and processes:
          </p>

          {/* Section 1 */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Eligibility for Refunds
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Refunds are applicable only to annual plans canceled within the
                  first 30 days of purchase.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>Monthly subscriptions are non-refundable.</span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Process for Refunds
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Submit a refund request through{" "}
                  <a
                    href="mailto:support@rhinontech.com"
                    className="text-blue-400 hover:text-blue-300 font-medium underline"
                  >
                    support@rhinontech.com
                  </a>{" "}
                  with your order details.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Refunds will be processed within 7–10 business days upon
                  approval.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Non-Refundable Items
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Setup fees, custom integrations, and usage-based costs are
                  non-refundable.
                </span>
              </li>
            </ul>
          </section>

          {/* Contact Section */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <p className="text-gray-300">
              For inquiries, contact us at:{" "}
              <a
                href="mailto:support@rhinontech.com"
                className="text-blue-400 hover:text-blue-300 font-medium underline"
              >
                support@rhinontech.com
              </a>
            </p>
          </div>

          {/* Last Updated */}
          <div className="mt-8 text-sm text-gray-500">
            <p>Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </>
  );
}
