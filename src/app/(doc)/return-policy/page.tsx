export const metadata = {
  title: "Return Policy – Saleszium AI Chat & Customer Growth Platform",
  description:
    "Read Saleszium's Return Policy to understand how returns, cancellations, and subscription adjustments work for our AI-powered customer chat, CRM, and automation tools.",
  keywords: [
    "Saleszium return policy",
    "AI chatbot return policy",
    "Saleszium subscription returns",
    "Saleszium AI chat platform policy",
    "Saleszium CRM return",
    "AI customer support policy",
    "Saleszium SaaS returns",
    "Saleszium AI billing and return terms",
  ],
  robots:
    "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  alternates: {
    canonical: "https://rhinontech.com/return-policy",
  },
  openGraph: {
    locale: "en_GB",
    type: "article",
    title: "Return Policy – Saleszium AI Chat Platform",
    description:
      "Learn about Saleszium's return and cancellation policy for AI chatbot and CRM automation subscriptions.",
    url: "https://rhinontech.com/return-policy",
    siteName: "Saleszium",
    images: [
      {
        url: "https://rhinontech.s3.ap-south-1.amazonaws.com/rhinon-admin/Logo_Rhinon_Tech_Dark%202.png",
        width: 1200,
        height: 630,
        alt: "Saleszium Return Policy Page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleszium Return Policy | AI Chat & CRM Platform",
    description:
      "Understand Saleszium's return and cancellation guidelines for AI chat, CRM, and automation solutions.",
  },
};

export default function ReturnPolicy() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Return Policy - Saleszium",
    "description": "Read Saleszium's Return Policy for AI chatbot and automation subscriptions",
    "author": {
      "@type": "Organization",
      "name": "Saleszium"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Saleszium",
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
          <h1 className="text-4xl font-bold text-white mb-4">Return Policy</h1>

          <p className="text-gray-300 mb-8">
            At <span className="font-semibold text-white">Saleszium</span>, we
            prioritize customer satisfaction and provide the following return
            guidelines to ensure a fair resolution for service issues:
          </p>

          {/* Section 1 */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Service Returns
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  If you experience issues with our services, contact us within 14
                  days to request a resolution.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Service adjustments or credits will be provided based on the
                  nature of the issue.
                </span>
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">Exceptions</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">•</span>
                <span>
                  Services disrupted due to misuse or external factors are not
                  eligible for return or adjustment.
                </span>
              </li>
            </ul>
          </section>

          {/* Contact Section */}
          <div className="mt-12 pt-8 border-t border-gray-700">
            <p className="text-gray-300">
              For inquiries, contact us at:{" "}
              <a
                href="mailto:info@rhinontech.com"
                className="text-blue-400 hover:text-blue-300 font-medium underline"
              >
                info@rhinontech.com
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
