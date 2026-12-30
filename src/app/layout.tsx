import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const title = "Saleszium | Part of Rhinon Tech";
const description =
  "Something better is in the works. We're evolving our products and building technology that helps businesses work smarter.";

export const metadata: Metadata = {
  metadataBase: new URL("https://saleszium.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Saleszium",
    title,
    description,
    images: [
      {
        url: "/assets/Saleszium_Logo.png",
        width: 2046,
        height: 672,
        alt: "Saleszium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/Saleszium_Logo.png"],
  },
  verification: {
    google: "oFNjd84lhv6mmqsdSBESEE01R9vODYcjfYeb2DNcu50",
  },
};

export const viewport: Viewport = {
  themeColor: "#061b31",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Saleszium",
  url: "https://saleszium.com",
  logo: "https://saleszium.com/assets/Saleszium_Logo.png",
  parentOrganization: {
    "@type": "Organization",
    name: "Rhinon Tech",
    url: "https://rhinontech.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9G0GGFT317"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9G0GGFT317');
          `}
        </Script>
      </body>
    </html>
  );
}
