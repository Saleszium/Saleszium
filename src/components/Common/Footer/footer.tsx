"use client";

import { Mail, MapPin, Phone, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";
import BackgroundBlurWrapper from "../BackgroundBlurWrapper/BackgroundBlurWrapper";

const data = {
  linkedinLink: "https://linkedin.com/company/rhinontech",
  twitterLink: "https://twitter.com/rhinontech",
  services: {
    webdev: "/web-development",
    webdesign: "/web-design",
    marketing: "/marketing",
    googleads: "/google-ads",
  },
  about: {
    history: "/company-history",
    team: "/meet-the-team",
    handbook: "/employee-handbook",
    careers: "/careers",
  },
  contact: {
    email: "support@rhinontech.com",
    phone: "+91 8249291789",
    address: "Hyderabad, Telangana, India",
  },
  company: {
    name: "Saleszium",
    description:
      "Building beautiful and functional web experiences with modern technologies. We help startups and businesses create their digital presence.",
    logo: "/assets/Saleszium_Light_Logo.png",
  },
};

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: data.linkedinLink },
  { icon: Twitter, label: "Twitter", href: data.twitterLink },
];

const aboutLinks = [
  { text: "Company History", href: data.about.history },
  { text: "Meet the Team", href: data.about.team },
  { text: "Employee Handbook", href: data.about.handbook },
  { text: "Careers", href: data.about.careers },
];

const serviceLinks = [
  { text: "Features", href: "/features" },
  { text: "About", href: "/about" },
  { text: "Pricing", href: "/pricing" },
];

const policyLinks = [
  { text: "Terms & Conditions", href: "/terms-and-conditions" },
  { text: "Refund Policy", href: "/refund-policy" },
  { text: "Return Policy", href: "/return-policy" },
  { text: "Contact Sales", href: "/book-demo" },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email },
  { icon: Phone, text: data.contact.phone },
  { icon: MapPin, text: data.contact.address, isAddress: true },
];

export default function Footer() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient effects - White only */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {/* Left white glow */}
        <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-white/10 rounded-full blur-[190px]" />
        {/* Right white glow */}
        <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-white/10 rounded-full blur-[190px]" />
        {/* Center subtle glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/8 rounded-full blur-[150px]" />
      </div>

      <footer className="w-full bg-black/10 relative">
        <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
          <BackgroundBlurWrapper
            blur="lg"
            overlay="bg-white/30 dark:bg-black/30"
            rounded="rounded-2xl"
            padding="p-6"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
              {/* Logo & company description */}
              <div className="lg:col-span-1">
                <div className="text-primary flex justify-center gap-2 sm:justify-start">
                  <img
                    src={data.company.logo || "/placeholder.svg"}
                    alt="Saleszium logo - AI chatbot and customer growth platform"
                    className="h-[56px] w-auto transition-transform duration-300 hover:scale-110"
                  />
                </div>

                <p className="text-foreground/70 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left text-sm">
                  {data.company.description}
                </p>

                <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <li key={label}>
                      <a
                        onClick={() => window.open(href, "_blank")}
                        className="text-primary hover:text-primary/80 transition-all duration-300 hover:scale-110 inline-block"
                      >
                        <span className="sr-only">{label}</span>
                        <Icon className="size-6" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Product, Legal & Support, Contact Us */}
              <div className="lg:col-span-4 flex flex-col sm:flex-row sm:justify-end sm:gap-12 lg:gap-16">
                <div className="text-center sm:text-left">
                  <p className="text-lg font-semibold text-white">Product</p>
                  <ul className="mt-8 space-y-4 text-sm">
                    {serviceLinks.map(({ text, href }) => (
                      <li key={text}>
                        <a
                          className="text-secondary-foreground/70 transition-all duration-300 hover:text-secondary-foreground hover:translate-x-1 inline-block"
                          href={href}
                        >
                          {text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center sm:text-left mt-8 sm:mt-0">
                  <p className="text-lg font-semibold text-white">
                    Legal & Support
                  </p>
                  <ul className="mt-8 space-y-4 text-sm">
                    {policyLinks.map(({ text, href }) => (
                      <li key={text}>
                        <a
                          href={href}
                          className="text-secondary-foreground/70 transition-all duration-300 hover:text-secondary-foreground hover:translate-x-1 inline-block"
                        >
                          {text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center sm:text-left mt-8 sm:mt-0">
                  <p className="text-lg font-semibold text-white">Contact Us</p>
                  <ul className="mt-8 space-y-4 text-sm">
                    {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                      <li key={text}>
                        <a
                          className="flex items-center justify-center gap-1.5 sm:justify-start group"
                          href="#"
                        >
                          <Icon className="text-primary size-5 shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-110" />
                          {isAddress ? (
                            <address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition-colors duration-300 group-hover:text-secondary-foreground">
                              {text}
                            </address>
                          ) : (
                            <span className="text-secondary-foreground/70 flex-1 transition-colors duration-300 group-hover:text-secondary-foreground">
                              {text}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </BackgroundBlurWrapper>

          <div className="mt-8 border-white/10 pt-6">
            <BackgroundBlurWrapper
              blur="lg"
              overlay="bg-white/20 dark:bg-black/20"
              rounded="rounded-2xl"
              padding="p-6"
            >
              <div className="text-center sm:flex sm:justify-between sm:text-left">
                <p className="text-sm text-foreground/70">
                  <span className="block sm:inline">All rights reserved.</span>
                </p>

                <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
                  &copy; 2025 {data.company.name}
                </p>
              </div>
            </BackgroundBlurWrapper>
          </div>
        </div>
      </footer>
    </div>
  );
}
