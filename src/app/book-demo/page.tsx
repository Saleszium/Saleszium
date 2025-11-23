import Booking from "@/components/Pages/Booking/Booking";
import React from "react";

export const metadata = {
  title: "Schedule Your Live AI Chatbot Demo | Rhinon Tech",
  description:
    "Book a personalized demo with Rhinon Tech. Choose a time slot to explore how our AI chatbot automates customer interactions, boosts engagement, and reduces support costs.",
  alternates: {
    canonical: "https://rhinon.tech/book-demo",
  },
};

const page = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Rhinon AI Chatbot Demo",
    "description": "Book a personalized demo to explore AI chatbot automation",
    "provider": {
      "@type": "Organization",
      "name": "Rhinon Tech"
    },
    "serviceType": "Software Demo"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Booking />
    </>
  );
};

export default page;
